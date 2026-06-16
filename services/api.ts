import { Employee, CreateEmployeeInput, UpdateEmployeeInput } from '../types/employee';
import { User, CreateUserInput, UpdateUserInput } from '../types/user';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export const api = {
  // Employee methods
  getEmployees: async (): Promise<Employee[]> => {
    const response = await fetch(`${BASE_URL}/employees`);
    if (!response.ok) {
      throw new Error(`Failed to fetch employees: ${response.status} ${response.statusText}`);
    }
    return response.json();
  },

  getEmployeeById: async (id: string): Promise<Employee | undefined> => {
    const response = await fetch(`${BASE_URL}/employees/${id}`);
    if (response.status === 404) return undefined;
    if (!response.ok) {
      throw new Error(`Failed to fetch employee: ${response.status} ${response.statusText}`);
    }
    return response.json();
  },

  createEmployee: async (input: CreateEmployeeInput): Promise<Employee> => {
    const response = await fetch(`${BASE_URL}/employees`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(input),
    });
    if (!response.ok) {
      throw new Error(`Failed to create employee: ${response.status} ${response.statusText}`);
    }
    return response.json();
  },

  updateEmployee: async (id: string, input: UpdateEmployeeInput): Promise<Employee> => {
    const response = await fetch(`${BASE_URL}/employees/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(input),
    });
    if (!response.ok) {
      throw new Error(`Failed to update employee: ${response.status} ${response.statusText}`);
    }
    return response.json();
  },

  deleteEmployee: async (id: string): Promise<void> => {
    const response = await fetch(`${BASE_URL}/employees/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error(`Failed to delete employee: ${response.status} ${response.statusText}`);
    }
  },

  // User methods
  getUsers: async (): Promise<User[]> => {
    const response = await fetch(`${BASE_URL}/users`);
    if (!response.ok) {
      throw new Error(`Failed to fetch users: ${response.status} ${response.statusText}`);
    }
    return response.json();
  },

  getUserById: async (id: string): Promise<User | undefined> => {
    const response = await fetch(`${BASE_URL}/users/${id}`);
    if (response.status === 404) return undefined;
    if (!response.ok) {
      throw new Error(`Failed to fetch user: ${response.status} ${response.statusText}`);
    }
    return response.json();
  },

  createUser: async (input: CreateUserInput): Promise<User> => {
    const response = await fetch(`${BASE_URL}/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(input),
    });
    if (!response.ok) {
      throw new Error(`Failed to create user: ${response.status} ${response.statusText}`);
    }
    return response.json();
  },

  updateUser: async (id: string, input: UpdateUserInput): Promise<User> => {
    const response = await fetch(`${BASE_URL}/users/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(input),
    });
    if (!response.ok) {
      throw new Error(`Failed to update user: ${response.status} ${response.statusText}`);
    }
    return response.json();
  },

  deleteUser: async (id: string): Promise<void> => {
    const response = await fetch(`${BASE_URL}/users/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error(`Failed to delete user: ${response.status} ${response.statusText}`);
    }
  },
};
