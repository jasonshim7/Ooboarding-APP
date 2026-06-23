export type Country = 'Korea' | 'Japan'
export type OnboardingStatus = 'Not Started' | 'In Progress' | 'Completed' | 'Delayed'
export type TaskStatus = 'Not Started' | 'In Progress' | 'Completed' | 'Blocked'
export type TaskOwner = 'HR' | 'Manager' | 'IT' | 'Finance' | 'Employee'
export type EmploymentType = 'Full-time' | 'Part-time' | 'Contract'

export interface NewHire {
  id: string
  full_name: string
  preferred_name: string | null
  country: Country
  email: string
  position: string
  department: string
  manager_name: string | null
  start_date: string
  employment_type: EmploymentType
  onboarding_status: OnboardingStatus
  notes: string | null
  created_at: string
  updated_at: string
}

export interface OnboardingTask {
  id: string
  new_hire_id: string
  task_name: string
  task_category: string
  country: Country
  owner: TaskOwner
  due_date: string | null
  status: TaskStatus
  description: string | null
  created_at: string
  updated_at: string
}

export interface TaskTemplate {
  id: string
  country: Country
  task_name: string
  task_category: string
  owner: TaskOwner
  default_due_offset_days: number
  description: string | null
  is_active: boolean
  created_at: string
}
