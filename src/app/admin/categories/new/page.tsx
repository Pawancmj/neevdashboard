"use client";

import { useState } from "react";
import { addCategory } from "@/lib/firestore";
import slugify from "@/utils/slugify";
import { useRouter } from "next/navigation";

export default function AddNewCategory() {
  const router = useRouter();

  const [name, setName] = useState("");

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const data = {
      name,
      slug: slugify(name),
      createdAt: new Date(),
    };

    await addCategory(data);
    router.push("/admin/categories");
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Add New Category</h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
        <input
          placeholder="Category Name"
          className="border p-2 rounded w-full"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <button className="bg-black text-white px-4 py-2 rounded">
          Add Category
        </button>
      </form>
    </div>
  );
}
