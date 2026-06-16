import { EmployeeStatus } from "@/types/employee";

interface BadgeProps {
  status: EmployeeStatus;
}

export function Badge({ status }: BadgeProps) {
  const styles = {
    Active: "badge-active",
    "On Leave": "badge-leave",
    Terminated: "badge-terminated",
  };

  const textMap = {
    Active: "Активен",
    "On Leave": "В отпуске",
    Terminated: "Уволен",
  };

  return (
    <span className={`badge ${styles[status]}`}>
      {textMap[status]}
    </span>
  );
}
