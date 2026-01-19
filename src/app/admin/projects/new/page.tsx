"use client";

import { useState } from "react";
import { addProject } from "@/lib/firestore";
import slugify from "@/utils/slugify";
import { useRouter } from "next/navigation";

export default function AddNewProject() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    price: "",
    type: "",
    status: "",
    developer: "",
    category: "",
    featured: false,
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const data = {
      ...form,
      slug: slugify(form.title),
      price: Number(form.price),
      createdAt: new Date(),
    };

    await addProject(data);
    router.push("/admin/projects");
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Add New Project</h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
        <input
          name="title"
          placeholder="Project Title"
          className="border p-2 rounded w-full"
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          className="border p-2 rounded w-full"
          rows={4}
          onChange={handleChange}
          required
        />

        <input
          name="location"
          placeholder="Location"
          className="border p-2 rounded w-full"
          onChange={handleChange}
        />

        <input
          name="price"
          type="number"
          placeholder="Price"
          className="border p-2 rounded w-full"
          onChange={handleChange}
        />

        <input
          name="type"
          placeholder="Type (Apartment, Villa)"
          className="border p-2 rounded w-full"
          onChange={handleChange}
        />

        <input
          name="status"
          placeholder="Status (Ready / Under Construction)"
          className="border p-2 rounded w-full"
          onChange={handleChange}
        />

        <input
          name="developer"
          placeholder="Developer Name"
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
          Add Project
        </button>
      </form>
    </div>
  );
}
