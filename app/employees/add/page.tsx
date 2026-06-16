"use client";

import { EmployeeForm } from "@/components/EmployeeForm";
import { api } from "@/services/api";
import { useRouter } from "next/navigation";
import { CreateEmployeeInput } from "@/types/employee";

export default function AddEmployeePage() {
  const router = useRouter();

  const handleSubmit = async (data: CreateEmployeeInput) => {
    await api.createEmployee(data);
    router.push("/");
    router.refresh();
  };

  return <EmployeeForm title="Добавить сотрудника" onSubmit={handleSubmit} />;
}
