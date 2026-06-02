import type { LucideIcon } from "lucide-react";
import { Home, IdCard, QrCode, User } from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const bottomNavItems: NavItem[] = [
  { href: "/", label: "Home", icon: Home },
  { href: "/passport", label: "Passport", icon: IdCard },
  { href: "/scan", label: "Scan", icon: QrCode },
  { href: "/profile", label: "Profile", icon: User },
];
