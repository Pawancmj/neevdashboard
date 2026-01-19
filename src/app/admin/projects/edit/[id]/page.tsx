"use client";

import { useEffect, useState } from "react";
import { getProjects, updateProject } from "@/lib/firestore";
import { useRouter, useParams } from "next/navigation";

export default function EditProject() {
  const { id } = useParams();
  const router = useRouter();

  const [form, setForm] = useState<any>(null);

  const load = async () => {
    const all = await getProjects();
    const single = all.find((p) => p.id === id);
    setForm(single);
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    await updateProject(id as string, form);
    router.push("/admin/projects");
  };

  if (!form) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Edit Project</h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
        <input
          name="title"
          className="border p-2 rounded w-full"
          value={form.title}
          onChange={handleChange}
        />

        <textarea
          name="description"
          className="border p-2 rounded w-full"
          rows={4}
          value={form.description}
          onChange={handleChange}
        />

        <input
          name="location"
          className="border p-2 rounded w-full"
          value={form.location}
          onChange={handleChange}
        />

        <input
          name="price"
          type="number"
          className="border p-2 rounded w-full"
          value={form.price}
          onChange={handleChange}
        />

        <button className="bg-black text-white px-4 py-2 rounded">
          Update Project
        </button>
      </form>
    </div>
  );
}
