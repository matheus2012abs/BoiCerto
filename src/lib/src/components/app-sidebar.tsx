"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/navigation";

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 hidden w-64 border-r bg-[#12372a] text-white lg:block">
      <div className="flex h-20 items-center gap-3 px-6">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#d6a84f] text-xl font-black">
          B
        </div>
        <div>
          <strong className="text-xl">BoiCerto</strong>
          <p className="text-xs text-green-100">Gestão pecuária</p>
        </div>
      </div>

      <nav className="space-y-1 px-3">
        {navigation.map(([label, href, Icon]) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm ${
              pathname === href
                ? "bg-white/15 font-semibold"
                : "text-green-100 hover:bg-white/10"
            }`}
          >
            <Icon size={18} />
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
