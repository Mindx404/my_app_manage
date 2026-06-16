"use client";

import { useEffect, useState, use } from "react";
import { api } from "@/services/api";
import { Employee } from "@/types/employee";
import { Badge } from "@/components/Badge";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  ChevronLeft, 
  Edit2, 
  Trash2, 
  Mail, 
  Phone, 
  Briefcase, 
  Calendar,
  User
} from "lucide-react";

interface EmployeeDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default function EmployeeDetailsPage({ params }: EmployeeDetailsPageProps) {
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

  const handleDelete = async () => {
    if (!confirm("Вы точно хотите удалить этого сотрудника?")) return;
    try {
      await api.deleteEmployee(id);
      router.push("/");
      router.refresh();
    } catch (err) {
      alert("Не удалось удалить сотрудника");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!employee) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 font-sans">
      <div className="flex items-center justify-between">
        <Link 
          href="/" 
          className="flex items-center text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors"
        >
          <ChevronLeft size={16} className="mr-1" />
          Вернуться к списку
        </Link>
        <div className="flex items-center gap-3">
          <Link 
            href={`/employees/edit/${employee.id}`}
            className="btn-secondary flex items-center gap-2"
          >
            <Edit2 size={16} />
            Редактировать
          </Link>
          <button 
            onClick={handleDelete}
            className="bg-rose-50 text-rose-600 hover:bg-rose-100 px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 border border-rose-200"
          >
            <Trash2 size={16} />
            Удалить
          </button>
        </div>
      </div>

      <div className="glass-card rounded-3xl overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
        <div className="px-8 pb-8">
          <div className="relative -mt-16 mb-6 flex items-end justify-between">
            <div className="flex items-end gap-6">
              <div className="w-32 h-32 rounded-3xl bg-white dark:bg-slate-800 p-2 shadow-xl">
                <div className="w-full h-full rounded-2xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-4xl font-bold text-indigo-600 dark:text-indigo-400">
                  {employee.fullName.charAt(0)}
                </div>
              </div>
              <div className="pb-2">
                <h1 className="text-3xl font-bold tracking-tight">{employee.fullName}</h1>
                <p className="text-lg text-slate-500 dark:text-slate-400">{employee.position}</p>
              </div>
            </div>
            <div className="pb-4">
              <Badge status={employee.status} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <div className="space-y-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Контактная информация</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Email</div>
                    <div className="font-medium">{employee.email}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Номер телефона</div>
                    <div className="font-medium">{employee.phone}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Рабочая информация</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                    <Briefcase size={20} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Отдел</div>
                    <div className="font-medium">{employee.department}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Дата добавления</div>
                    <div className="font-medium">{new Date(employee.createdAt).toLocaleDateString("ru-RU")}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
