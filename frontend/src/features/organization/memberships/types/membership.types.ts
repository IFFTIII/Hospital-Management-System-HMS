export interface DepartmentMembership {
  id: number;
  user_id: number;
  user_email: string;
  department_id: number;
  department_name: string;
  is_primary: boolean;
  is_active: boolean;
  assigned_at: string;
}

export interface DepartmentMembershipInput {
  user_id: number;
  department_id: number;
  is_primary: boolean;
}
