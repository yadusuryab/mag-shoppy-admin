"use client";
import { usePathname } from "next/navigation";
import { Package, Settings, Star } from "lucide-react";
import Link from "next/link";

const navItems = [
  { href: "/admin", label: "Products", icon: Package },
  { href: "/admin/settings", label: "Settings", icon: Settings },
  { href: "/admin/reviews", label: "Reviews", icon: Star },
];

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav className="flex items-center gap-1 bg-primary justify-around p-2 overflow-x-auto">
        
      {navItems.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-2 px-3 md:px-4 py-2 rounded-full text-xs md:text-sm font-semibold whitespace-nowrap transition ${
              active
                ? "bg-secondary text-white"
                : "text-muted-foreground hover:bg-muted"
            }`}
          >
            <Icon className="h-4 w-4" />
            <span className=" sm:inline">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}