-- ============================================================
-- HR Onboarding Portal — Seed Data: Task Templates
-- Run AFTER 001_create_tables.sql
-- ============================================================

-- ============================================================
-- Korea Templates
-- ============================================================
INSERT INTO task_templates (country, task_name, task_category, owner, default_due_offset_days, description)
VALUES
  -- Documentation (collect before or on start date)
  ('Korea', 'Collect resident registration document',       'Documentation', 'HR',      -7,  '주민등록등본 수집 — Collect a copy of the resident registration certificate'),
  ('Korea', 'Collect bank account copy',                   'Documentation', 'HR',      -7,  '통장 사본 수집 — Collect bank account details for payroll setup'),
  ('Korea', 'Collect previous income tax document',        'Documentation', 'HR',       0,  '근로소득 원천징수영수증 수집 — Previous employer's withholding tax receipt if applicable'),

  -- Compliance
  ('Korea', 'Register four major social insurances',       'Compliance',    'HR',       1,  '4대보험 가입 신고 — Register for national health, pension, employment, and workers'' compensation insurance'),

  -- Legal
  ('Korea', 'Prepare employment contract',                 'Legal',         'HR',      -3,  '근로계약서 준비 및 서명 — Prepare and obtain signature on employment contract'),

  -- IT Setup
  ('Korea', 'Prepare IT account',                          'IT Setup',      'IT',      -1,  'Create corporate email, system logins, and required software access'),
  ('Korea', 'Prepare laptop',                              'IT Setup',      'IT',      -1,  'Configure and deliver laptop with required applications pre-installed'),

  -- Communication
  ('Korea', 'Send first-day guidance email',               'Communication', 'HR',      -1,  'Send welcome email with first-day schedule, office address, and dress code'),

  -- Training
  ('Korea', 'Assign mandatory compliance training',        'Training',      'HR',       1,  '필수 교육 배정 — Assign workplace safety, anti-harassment, and compliance e-learning'),

  -- Finance
  ('Korea', 'Confirm payroll registration',                'Finance',       'Finance',  1,  '급여 시스템 등록 확인 — Verify employee is correctly registered in the payroll system');


-- ============================================================
-- Japan Templates
-- ============================================================
INSERT INTO task_templates (country, task_name, task_category, owner, default_due_offset_days, description)
VALUES
  -- Documentation
  ('Japan', 'Collect MyNumber-related document',           'Documentation', 'HR',      -7,  'マイナンバー収集 — Collect My Number card or notification card copy for tax/insurance'),
  ('Japan', 'Collect bank account information',            'Documentation', 'HR',      -7,  '銀行口座情報収集 — Collect bank account details for salary payment'),
  ('Japan', 'Collect commuting route information',         'Documentation', 'HR',       0,  '通勤経路届提出 — Collect commuting route for transportation allowance calculation'),
  ('Japan', 'Confirm dependent information',               'Documentation', 'HR',       0,  '扶養家族情報確認 — Collect dependent information if applicable for tax withholding adjustment'),

  -- Compliance
  ('Japan', 'Confirm social insurance enrollment',         'Compliance',    'HR',       1,  '社会保険加入手続き — Complete enrollment in health insurance, welfare pension, and employment insurance'),

  -- Legal
  ('Japan', 'Prepare employment contract',                 'Legal',         'HR',      -3,  '労働条件通知書・雇用契約書 — Prepare labor conditions notification and employment agreement'),

  -- IT Setup
  ('Japan', 'Prepare IT account',                          'IT Setup',      'IT',      -1,  'Create corporate email, system logins, and required software access'),
  ('Japan', 'Prepare laptop',                              'IT Setup',      'IT',      -1,  'Configure and deliver laptop with required applications pre-installed'),

  -- Communication
  ('Japan', 'Send first-day guidance email',               'Communication', 'HR',      -1,  '入社案内メール送信 — Send welcome email with first-day schedule and office information in Japanese'),

  -- Training
  ('Japan', 'Assign mandatory compliance training',        'Training',      'HR',       1,  '必須研修割り当て — Assign workplace compliance and safety training courses'),

  -- Finance
  ('Japan', 'Confirm payroll registration',                'Finance',       'Finance',  1,  '給与システム登録確認 — Verify employee is correctly registered in the payroll system');
