-- Task Templates seed data (run once after schema.sql)

INSERT INTO task_templates (id, country, task_name, task_category, owner, default_due_offset_days, description, is_active, created_at) VALUES
-- Korea (10 tasks)
('tpl-kr-001','Korea','Collect resident registration document','Documentation','HR',-7,'주민등록등본 수집 — Collect a copy of the resident registration certificate',true,'2024-01-01T00:00:00.000Z'),
('tpl-kr-002','Korea','Collect bank account copy','Documentation','HR',-7,'통장 사본 수집 — Collect bank account details for payroll setup',true,'2024-01-01T00:00:00.000Z'),
('tpl-kr-003','Korea','Collect previous income tax document','Documentation','HR',0,'근로소득 원천징수영수증 — Previous employer withholding tax receipt if applicable',true,'2024-01-01T00:00:00.000Z'),
('tpl-kr-004','Korea','Register four major social insurances','Compliance','HR',1,'4대보험 가입 신고 — Register for national health, pension, employment, and workers'' compensation insurance',true,'2024-01-01T00:00:00.000Z'),
('tpl-kr-005','Korea','Prepare employment contract','Legal','HR',-3,'근로계약서 준비 및 서명 — Prepare and obtain signature on employment contract',true,'2024-01-01T00:00:00.000Z'),
('tpl-kr-006','Korea','Prepare IT account','IT Setup','IT',-1,'Create corporate email, system logins, and required software access',true,'2024-01-01T00:00:00.000Z'),
('tpl-kr-007','Korea','Prepare laptop','IT Setup','IT',-1,'Configure and deliver laptop with required applications pre-installed',true,'2024-01-01T00:00:00.000Z'),
('tpl-kr-008','Korea','Send first-day guidance email','Communication','HR',-1,'Send welcome email with first-day schedule, office address, and dress code',true,'2024-01-01T00:00:00.000Z'),
('tpl-kr-009','Korea','Assign mandatory compliance training','Training','HR',1,'필수 교육 배정 — Assign workplace safety, anti-harassment, and compliance e-learning',true,'2024-01-01T00:00:00.000Z'),
('tpl-kr-010','Korea','Confirm payroll registration','Finance','Finance',1,'급여 시스템 등록 확인 — Verify employee is correctly registered in the payroll system',true,'2024-01-01T00:00:00.000Z'),

-- Japan (11 tasks)
('tpl-jp-001','Japan','Collect MyNumber-related document','Documentation','HR',-7,'マイナンバー収集 — Collect My Number card or notification card copy for tax/insurance',true,'2024-01-01T00:00:00.000Z'),
('tpl-jp-002','Japan','Collect bank account information','Documentation','HR',-7,'銀行口座情報収集 — Collect bank account details for salary payment',true,'2024-01-01T00:00:00.000Z'),
('tpl-jp-003','Japan','Collect commuting route information','Documentation','HR',0,'通勤経路届提出 — Collect commuting route for transportation allowance calculation',true,'2024-01-01T00:00:00.000Z'),
('tpl-jp-004','Japan','Confirm dependent information','Documentation','HR',0,'扶養家族情報確認 — Collect dependent information if applicable for tax withholding',true,'2024-01-01T00:00:00.000Z'),
('tpl-jp-005','Japan','Confirm social insurance enrollment','Compliance','HR',1,'社会保険加入手続き — Complete enrollment in health insurance, welfare pension, and employment insurance',true,'2024-01-01T00:00:00.000Z'),
('tpl-jp-006','Japan','Prepare employment contract','Legal','HR',-3,'労働条件通知書・雇用契約書 — Prepare labor conditions notification and employment agreement',true,'2024-01-01T00:00:00.000Z'),
('tpl-jp-007','Japan','Prepare IT account','IT Setup','IT',-1,'Create corporate email, system logins, and required software access',true,'2024-01-01T00:00:00.000Z'),
('tpl-jp-008','Japan','Prepare laptop','IT Setup','IT',-1,'Configure and deliver laptop with required applications pre-installed',true,'2024-01-01T00:00:00.000Z'),
('tpl-jp-009','Japan','Send first-day guidance email','Communication','HR',-1,'入社案内メール送信 — Send welcome email with first-day schedule and office information in Japanese',true,'2024-01-01T00:00:00.000Z'),
('tpl-jp-010','Japan','Assign mandatory compliance training','Training','HR',1,'必須研修割り当て — Assign workplace compliance and safety training courses',true,'2024-01-01T00:00:00.000Z'),
('tpl-jp-011','Japan','Confirm payroll registration','Finance','Finance',1,'給与システム登録確認 — Verify employee is correctly registered in the payroll system',true,'2024-01-01T00:00:00.000Z')

ON CONFLICT (id) DO NOTHING;
