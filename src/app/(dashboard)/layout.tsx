import DashboardShell from "@/components/layout/dashboard-shell";
import Link from "next/link";
import { Plus } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const action = (
    <Link
      href="/scan"
      className="inline-flex items-center gap-2 rounded-2xl bg-[var(--green-main)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--green-hover)]"
    >
      <Plus className="h-4 w-4" />
      Tambah Nota
    </Link>
  );

  return <DashboardShell action={action}>{children}</DashboardShell>;
}