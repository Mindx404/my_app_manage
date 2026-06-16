"use client";

import { useEffect, useState, use } from "react";
import { EmployeeForm } from "@/components/EmployeeForm";
import { api } from "@/services/api";
import { useRouter } from "next/navigation";
import { Employee, CreateEmployeeInput } from "@/types/employee";

interface EditEmployeePageProps {
  params: Promise<{ id: string }>;
}

export default function EditEmployeePage({ params }: EditEmployeePageProps) {
  const { id } = use(params);
  const router = useRouter();
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const data = await api.getEmployeeById(id);
        if (data) {
          setEmployee(data);
        } else {
          router.push("/");
        }
      } catch (err) {
        router.push("/");
      } finally {
        setLoading(false);
      }
    };
    fetchEmployee();
  }, [id, router]);

  const handleSubmit = async (data: CreateEmployeeInput) => {
    await api.updateEmployee(id, data);
    router.push("/");
    router.refresh();
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-slate-500 font-medium font-sans">Загрузка данных сотрудника...</p>
      </div>
    );
  }

  if (!employee) return null;

  return (
    <EmployeeForm 
      title={`Редактировать: ${employee.fullName}`} 
      initialData={employee} 
      onSubmit={handleSubmit} 
    />
  );
}
