import {
  CircleHelp,
  History,
  LayoutGrid,
  ReceiptText,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const dashboardNavItems: NavItem[] = [
  {
    label: "Beranda",
    href: "/dashboard",
    icon: LayoutGrid,
  },
  {
    label: "History",
    href: "/history",
    icon: History,
  },
  {
    label: "Scan/Upload",
    href: "/scan",
    icon: ReceiptText,
  },
  {
    label: "Profil",
    href: "/profile",
    icon: UserRound,
  },
  {
    label: "FAQ",
    href: "/faq",
    icon: CircleHelp,
  },
];