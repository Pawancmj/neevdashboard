"use client";

import { useState } from "react";
import { login } from "@/lib/auth";
import { setCookie } from "cookies-next";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e: any) => {
    e.preventDefault();
    try {
      const res = await login(email, password);
      const token = await res.user.getIdToken();

      setCookie("firebaseToken", token);

      router.push("/admin/dashboard");
    } catch (err: any) {
      setError("Invalid credentials");
    }
  };

  return (
    <form
      onSubmit={handleLogin}
      className="p-8 bg-white shadow-xl rounded-xl w-96 space-y-4"
    >
      <h2 className="text-2xl font-semibold text-center">Admin Login</h2>

      {error && <p className="text-red-500 text-center">{error}</p>}

      <input
        type="email"
        placeholder="Email"
        className="border p-2 w-full rounded"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="border p-2 w-full rounded"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        type="submit"
        className="bg-black text-white w-full py-2 rounded"
      >
        Login
      </button>
    </form>
  );
}
