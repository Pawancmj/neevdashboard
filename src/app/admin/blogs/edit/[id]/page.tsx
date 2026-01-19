"use client";

import { useEffect, useState } from "react";
import { getBlogs, updateBlog } from "@/lib/firestore";
import { useRouter, useParams } from "next/navigation";

export default function EditBlog() {
  const { id } = useParams();
  const router = useRouter();

  const [form, setForm] = useState<any>(null);

  const loadBlog = async () => {
    const all = await getBlogs();
    const single = all.find((b) => b.id === id);
    setForm(single);
  };

  useEffect(() => {
    loadBlog();
  }, []);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    await updateBlog(id as string, form);
    router.push("/admin/blogs");
  };

  if (!form) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Edit Blog</h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
        <input
          name="title"
          className="border p-2 rounded w-full"
          value={form.title}
          onChange={handleChange}
        />

        <textarea
          name="content"
          className="border p-2 rounded w-full"
          rows={5}
          value={form.content}
          onChange={handleChange}
        />

        <input
          name="author"
          className="border p-2 rounded w-full"
          value={form.author}
          onChange={handleChange}
        />

        <input
          name="category"
          className="border p-2 rounded w-full"
          value={form.category}
          onChange={handleChange}
        />

        <button className="bg-black text-white px-4 py-2 rounded">
          Update Blog
        </button>
      </form>
    </div>
  );
}
