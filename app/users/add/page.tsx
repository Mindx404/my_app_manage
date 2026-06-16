"use client";

import { UserForm } from "@/components/UserForm";
import { api } from "@/services/api";
import { useRouter } from "next/navigation";
import { CreateUserInput } from "@/types/user";

export default function AddUserPage() {
  const router = useRouter();

  const handleSubmit = async (data: CreateUserInput) => {
    await api.createUser(data);
    router.push("/");
    router.refresh();
  };

  return <UserForm title="Add New User" onSubmit={handleSubmit} />;
}
