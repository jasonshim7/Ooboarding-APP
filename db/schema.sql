-- HR Onboarding Portal — Neon PostgreSQL Schema

CREATE TABLE IF NOT EXISTS new_hires (
  id                TEXT PRIMARY KEY,
  full_name         TEXT NOT NULL,
  preferred_name    TEXT,
  country           TEXT NOT NULL,
  email             TEXT NOT NULL UNIQUE,
  position          TEXT NOT NULL,
  department        TEXT NOT NULL,
  manager_name      TEXT,
  start_date        TEXT NOT NULL,      -- YYYY-MM-DD
  employment_type   TEXT NOT NULL,
  onboarding_status TEXT NOT NULL DEFAULT 'Not Started',
  notes             TEXT,
  created_at        TEXT NOT NULL,
  updated_at        TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS onboarding_tasks (
  id             TEXT PRIMARY KEY,
  new_hire_id    TEXT NOT NULL REFERENCES new_hires(id) ON DELETE CASCADE,
  task_name      TEXT NOT NULL,
  task_category  TEXT NOT NULL,
  country        TEXT NOT NULL,
  owner          TEXT NOT NULL,
  due_date       TEXT,                  -- YYYY-MM-DD
  status         TEXT NOT NULL DEFAULT 'Not Started',
  description    TEXT,
  created_at     TEXT NOT NULL,
  updated_at     TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_tasks_hire_id ON onboarding_tasks(new_hire_id);

CREATE TABLE IF NOT EXISTS task_templates (
  id                       TEXT PRIMARY KEY,
  country                  TEXT NOT NULL,
  task_name                TEXT NOT NULL,
  task_category            TEXT NOT NULL,
  owner                    TEXT NOT NULL,
  default_due_offset_days  INTEGER NOT NULL DEFAULT 0,
  description              TEXT,
  is_active                BOOLEAN NOT NULL DEFAULT TRUE,
  created_at               TEXT NOT NULL
);
