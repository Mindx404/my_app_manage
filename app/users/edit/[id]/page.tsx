"use client";

import { useEffect, useState, use } from "react";
import { UserForm } from "@/components/UserForm";
import { api } from "@/services/api";
import { useRouter } from "next/navigation";
import { User, CreateUserInput } from "@/types/user";

interface EditUserPageProps {
  params: Promise<{ id: string }>;
}

export default function EditUserPage({ params }: EditUserPageProps) {
  const { id } = use(params);
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await api.getUserById(id);
        if (data) {
          setUser(data);
        } else {
          router.push("/");
        }
      } catch (err) {
        router.push("/");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id, router]);

  const handleSubmit = async (data: CreateUserInput) => {
    await api.updateUser(id, data);
    router.push("/");
    router.refresh();
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-slate-500 font-medium">Loading user details...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <UserForm 
      title={`Edit ${user.name}`} 
      initialData={user} 
      onSubmit={handleSubmit} 
    />
  );
}
