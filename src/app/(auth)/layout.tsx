"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NavLinks = [
  { name: "register", href: "/register" },
  { name: "login", href: "/login" },
];

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const activeStyle = {
    color: "red",
    fontWeight: "bold",
  };

  return (
    <div className="min-h-screen p-4">
      <div className="flex gap-4 mb-6">
        {NavLinks.map((link) => {
          const isActive = pathname.startsWith(link.href);

          return (
            <Link
              key={link.name}
              href={link.href}
              style={isActive ? activeStyle : {}}
            >
              {link.name}
            </Link>
          );
        })}
      </div>

      {children}
    </div>
  );
}
