"use client";

import { useEffect, useState } from "react";
import { ClipboardList, Home, Package, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface MobileNavItem {
  id: string;
  href: string;
  label: string;
  icon: LucideIcon;
}

const navItems: MobileNavItem[] = [
  { id: "inicio", href: "#inicio", label: "Inicio", icon: Home },
  { id: "servicios", href: "#servicios", label: "Servicios", icon: Wrench },
  { id: "paquetes", href: "#paquetes", label: "Paquetes", icon: Package },
  { id: "cotizar", href: "#cotizar", label: "Cotizar", icon: ClipboardList },
];

/** Barra de navegación fija para móvil con sección activa según el scroll. */
export function MobileNav() {
  const [activeId, setActiveId] = useState<string | null>("inicio");

  useEffect(() => {
    const visibleSections = new Map<string, boolean>();
    const observedIds = navItems.map((item) => item.id);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleSections.set(entry.target.id, entry.isIntersecting);
        }

        const nextActive = observedIds.find((id) => visibleSections.get(id));
        setActiveId(nextActive ?? null);
      },
      // Detecta la sección que cruza la franja central de la pantalla.
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
    );

    for (const id of observedIds) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Navegación inferior"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-12px_30px_-24px_var(--overlay)] backdrop-blur-md lg:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-4 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;

          return (
            <li key={item.id}>
              <a
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`flex min-h-16 flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-[11px] font-extrabold transition-colors ${
                  isActive
                    ? "text-primary"
                    : "text-muted hover:text-foreground"
                }`}
              >
                <span
                  className={`grid h-7 w-11 place-items-center rounded-full transition-colors ${
                    isActive ? "bg-accent-soft text-accent-ink" : ""
                  }`}
                >
                  <Icon aria-hidden="true" className="size-[19px]" strokeWidth={2} />
                </span>
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
