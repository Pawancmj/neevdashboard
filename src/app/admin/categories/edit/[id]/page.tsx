"use client";

import { useEffect, useState } from "react";
import { getCategories, updateCategory } from "@/lib/firestore";
import slugify from "@/utils/slugify";
import { useRouter, useParams } from "next/navigation";

export default function EditCategory() {
  const { id } = useParams();
  const router = useRouter();

  const [name, setName] = useState("");

  const loadCategory = async () => {
    const all = await getCategories();
    const single = all.find((c) => c.id === id);
    setName(single?.name || "");
  };

  useEffect(() => {
    loadCategory();
  }, []);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    await updateCategory(id as string, {
      name,
      slug: slugify(name),
    });

    router.push("/admin/categories");
  };

  if (!name) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Edit Category</h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
        <input
          className="border p-2 rounded w-full"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button className="bg-black text-white px-4 py-2 rounded">
          Update Category
        </button>
      </form>
    </div>
  );
}
