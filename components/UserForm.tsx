"use client";

import { useState } from "react";
import { User, CreateUserInput } from "@/types/user";
import { User as UserIcon, Mail, ChevronLeft, Save, Lock } from "lucide-react";
import Link from "next/link";

interface UserFormProps {
  initialData?: User;
  onSubmit: (data: CreateUserInput) => Promise<void>;
  title: string;
}

export function UserForm({ initialData, onSubmit, title }: UserFormProps) {
  const [formData, setFormData] = useState<CreateUserInput>({
    name: initialData?.name || "",
    email: initialData?.email || "",
    password: "", // Password is only used for creation usually, but we include it here
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <Link 
          href="/" 
          className="flex items-center text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors"
        >
          <ChevronLeft size={16} className="mr-1" />
          Back to List
        </Link>
      </div>

      <div className="glass-card rounded-2xl p-8 space-y-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          <p className="text-slate-500 text-sm">Fill in the user information below.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold flex items-center gap-2">
                <UserIcon size={16} className="text-slate-400" />
                Name
              </label>
              <input
                required
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="input-field"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold flex items-center gap-2">
                <Mail size={16} className="text-slate-400" />
                Email Address
              </label>
              <input
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="input-field"
              />
            </div>
            
            {/* Show password field if not editing existing user */}
            {!initialData && (
              <div className="space-y-2">
                <label className="text-sm font-semibold flex items-center gap-2">
                  <Lock size={16} className="text-slate-400" />
                  Password
                </label>
                <input
                  required
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="******"
                  className="input-field"
                />
              </div>
            )}
          </div>

          {error && (
            <div className="p-4 bg-rose-50 border border-rose-100 rounded-lg text-rose-600 text-sm">
              {error}
            </div>
          )}

          <div className="pt-4 flex items-center justify-end gap-3">
            <Link href="/" className="btn-secondary">
              Cancel
            </Link>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn-primary flex items-center gap-2"
            >
              <Save size={18} />
              {isSubmitting ? "Saving..." : "Save User"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
