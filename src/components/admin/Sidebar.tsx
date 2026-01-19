"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const path = usePathname();

  const links = [
    { href: "/admin/dashboard", label: "Dashboard" },
    { href: "/admin/projects", label: "Projects" },
    { href: "/admin/blogs", label: "Blogs" },
    { href: "/admin/developers", label: "Developers" },
    { href: "/admin/categories", label: "Categories" },
    { href: "/admin/testimonials", label: "Testimonials" },
    { href: "/admin/careers", label: "Careers" },
    { href: "/admin/settings", label: "Settings" },
  ];

  return (
    <div className="w-64 bg-gray-900 text-white h-screen p-5 space-y-4">
      <h2 className="text-xl font-bold mb-5">Admin Panel</h2>

      {links.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`block p-2 rounded ${
            path === item.href ? "bg-gray-700" : "hover:bg-gray-800"
          }`}
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}
