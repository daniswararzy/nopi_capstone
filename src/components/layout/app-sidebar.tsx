"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import AppLogo from "@/components/shared/app-logo";
import { dashboardNavItems } from "@/lib/navigation";

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden min-h-screen w-[272px] shrink-0 border-r border-[#ECECEC] bg-[var(--sidebar-bg)] px-6 py-8 lg:block">
      <AppLogo className="mb-12 px-2" />

      <nav className="space-y-2">
        {dashboardNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "group flex items-center gap-3 rounded-2xl px-4 py-3 text-[15px] font-medium transition-all duration-200",
                isActive
                  ? "bg-[var(--orange-soft)] text-[var(--orange-main)]"
                  : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
              )}
            >
              <Icon
                className={clsx(
                  "h-5 w-5 transition-colors",
                  isActive
                    ? "text-[var(--orange-main)]"
                    : "text-zinc-400 group-hover:text-zinc-700"
                )}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}