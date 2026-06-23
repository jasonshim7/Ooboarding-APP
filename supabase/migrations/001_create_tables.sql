-- ============================================================
-- HR Onboarding Portal — Database Schema
-- Run this in: Supabase Dashboard > SQL Editor
-- ============================================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- 1. new_hires
-- ============================================================
CREATE TABLE new_hires (
  id                UUID        DEFAULT uuid_generate_v4() PRIMARY KEY,
  full_name         TEXT        NOT NULL,
  preferred_name    TEXT,
  country           TEXT        NOT NULL CHECK (country IN ('Korea', 'Japan')),
  email             TEXT        NOT NULL UNIQUE,
  position          TEXT        NOT NULL,
  department        TEXT        NOT NULL,
  manager_name      TEXT,
  start_date        DATE        NOT NULL,
  employment_type   TEXT        NOT NULL CHECK (employment_type IN ('Full-time', 'Part-time', 'Contract')),
  onboarding_status TEXT        NOT NULL DEFAULT 'Not Started'
                                CHECK (onboarding_status IN ('Not Started', 'In Progress', 'Completed', 'Delayed')),
  notes             TEXT,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 2. onboarding_tasks
-- ============================================================
CREATE TABLE onboarding_tasks (
  id           UUID        DEFAULT uuid_generate_v4() PRIMARY KEY,
  new_hire_id  UUID        NOT NULL REFERENCES new_hires(id) ON DELETE CASCADE,
  task_name    TEXT        NOT NULL,
  task_category TEXT       NOT NULL,
  country      TEXT        NOT NULL CHECK (country IN ('Korea', 'Japan')),
  owner        TEXT        NOT NULL CHECK (owner IN ('HR', 'Manager', 'IT', 'Finance', 'Employee')),
  due_date     DATE,
  status       TEXT        NOT NULL DEFAULT 'Not Started'
                           CHECK (status IN ('Not Started', 'In Progress', 'Completed', 'Blocked')),
  description  TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index for fast lookup of tasks per hire
CREATE INDEX idx_onboarding_tasks_new_hire_id ON onboarding_tasks(new_hire_id);

-- ============================================================
-- 3. task_templates
-- ============================================================
CREATE TABLE task_templates (
  id                      UUID        DEFAULT uuid_generate_v4() PRIMARY KEY,
  country                 TEXT        NOT NULL CHECK (country IN ('Korea', 'Japan')),
  task_name               TEXT        NOT NULL,
  task_category           TEXT        NOT NULL,
  owner                   TEXT        NOT NULL CHECK (owner IN ('HR', 'Manager', 'IT', 'Finance', 'Employee')),
  default_due_offset_days INTEGER     NOT NULL DEFAULT 0,
  -- negative = before start date, 0 = start day, positive = after start date
  description             TEXT,
  is_active               BOOLEAN     NOT NULL DEFAULT TRUE,
  created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 4. Auto-update updated_at trigger
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_new_hires_updated_at
  BEFORE UPDATE ON new_hires
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_onboarding_tasks_updated_at
  BEFORE UPDATE ON onboarding_tasks
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- 5. Row Level Security
-- All authenticated users are HR — full access to all tables.
-- Extend this with role-based policies as the app grows.
-- ============================================================
ALTER TABLE new_hires       ENABLE ROW LEVEL SECURITY;
ALTER TABLE onboarding_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE task_templates   ENABLE ROW LEVEL SECURITY;

CREATE POLICY "HR: full access to new_hires"
  ON new_hires FOR ALL TO authenticated
  USING (true) WITH CHECK (true);

CREATE POLICY "HR: full access to onboarding_tasks"
  ON onboarding_tasks FOR ALL TO authenticated
  USING (true) WITH CHECK (true);

CREATE POLICY "HR: full access to task_templates"
  ON task_templates FOR ALL TO authenticated
  USING (true) WITH CHECK (true);
