"use client";

import { useState } from "react";
import { addBlog } from "@/lib/firestore";
import slugify from "@/utils/slugify";
import { useRouter } from "next/navigation";

export default function AddNewBlog() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    content: "",
    author: "",
    category: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const data = {
      ...form,
      slug: slugify(form.title),
      createdAt: new Date(),
    };

    await addBlog(data);
    router.push("/admin/blogs");
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Add New Blog</h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
        <input
          name="title"
          placeholder="Blog Title"
          className="border p-2 rounded w-full"
          onChange={handleChange}
          required
        />

        <textarea
          name="content"
          placeholder="Blog Content"
          className="border p-2 rounded w-full"
          rows={5}
          onChange={handleChange}
          required
        />

        <input
          name="author"
          placeholder="Author Name"
          className="border p-2 rounded w-full"
          onChange={handleChange}
        />

        <input
          name="category"
          placeholder="Category"
          className="border p-2 rounded w-full"
          onChange={handleChange}
        />

        <button className="bg-black text-white px-4 py-2 rounded">
          Add Blog
        </button>
      </form>
    </div>
  );
}
