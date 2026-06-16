"use client";

import { useState } from "react";
import { Employee, CreateEmployeeInput, EmployeeStatus } from "@/types/employee";
import { User, Mail, Briefcase, Phone, ChevronLeft, Save } from "lucide-react";
import Link from "next/link";

interface EmployeeFormProps {
  initialData?: Employee;
  onSubmit: (data: CreateEmployeeInput) => Promise<void>;
  title: string;
}

export function EmployeeForm({ initialData, onSubmit, title }: EmployeeFormProps) {
  const [formData, setFormData] = useState<CreateEmployeeInput>({
    fullName: initialData?.fullName || "",
    email: initialData?.email || "",
    position: initialData?.position || "",
    department: initialData?.department || "",
    phone: initialData?.phone || "",
    status: initialData?.status || "Active",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      await onSubmit(formData);
    } catch (err) {
      setError("Что-то пошло не так. Попробуйте еще раз.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in slide-in-from-bottom-4 duration-500 font-sans">
      <div className="flex items-center justify-between">
        <Link 
          href="/" 
          className="flex items-center text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors"
        >
          <ChevronLeft size={16} className="mr-1" />
          Вернуться к списку
        </Link>
      </div>

      <div className="glass-card rounded-2xl p-8 space-y-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          <p className="text-slate-500 text-sm mt-1">Заполните информацию о сотруднике ниже.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold flex items-center gap-2">
                <User size={16} className="text-slate-400" />
                ФИО
              </label>
              <input
                required
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Иван Иванов"
                className="input-field"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold flex items-center gap-2">
                <Mail size={16} className="text-slate-400" />
                Email
              </label>
              <input
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="ivan@example.com"
                className="input-field"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold flex items-center gap-2">
                <Briefcase size={16} className="text-slate-400" />
                Должность
              </label>
              <input
                required
                name="position"
                value={formData.position}
                onChange={handleChange}
                placeholder="Менеджер проектов"
                className="input-field"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold flex items-center gap-2">
                <Briefcase size={16} className="text-slate-400" />
                Отдел
              </label>
              <input
                required
                name="department"
                value={formData.department}
                onChange={handleChange}
                placeholder="Отдел продаж"
                className="input-field"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold flex items-center gap-2">
                <Phone size={16} className="text-slate-400" />
                Номер телефона
              </label>
              <input
                required
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+7 (999) 000-00-00"
                className="input-field"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold flex items-center gap-2">
                Статус
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="input-field appearance-none cursor-pointer"
              >
                <option value="Active">Активен</option>
                <option value="On Leave">В отпуске</option>
                <option value="Terminated">Уволен</option>
              </select>
            </div>
          </div>

          {error && (
            <div className="p-4 bg-rose-50 border border-rose-100 rounded-lg text-rose-600 text-sm">
              {error}
            </div>
          )}

          <div className="pt-4 flex items-center justify-end gap-3">
            <Link href="/" className="btn-secondary">
              Отмена
            </Link>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn-primary flex items-center gap-2"
            >
              <Save size={18} />
              {isSubmitting ? "Сохранение..." : "Сохранить"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
