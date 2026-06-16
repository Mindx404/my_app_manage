export type EmployeeStatus = 'Active' | 'On Leave' | 'Terminated';

export interface Employee {
  id: string;
  fullName: string;
  position: string;
  department: string;
  email: string;
  phone: string;
  status: EmployeeStatus;
  createdAt: string;
}

export type CreateEmployeeInput = Omit<Employee, 'id' | 'createdAt'>;
export type UpdateEmployeeInput = Partial<CreateEmployeeInput>;
