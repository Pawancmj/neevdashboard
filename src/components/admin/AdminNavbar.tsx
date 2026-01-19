"use client";
import { logout } from "@/lib/auth";
import { deleteCookie } from "cookies-next";
import { useRouter } from "next/navigation";

export default function AdminNavbar() {
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    deleteCookie("firebaseToken");
    router.push("/admin/login");
  };

  return (
    <div className="w-full bg-white shadow p-4 flex justify-end">
      <button
        onClick={handleLogout}
        className="px-4 py-1 bg-red-500 text-white rounded"
      >
        Logout
      </button>
    </div>
  );
}
