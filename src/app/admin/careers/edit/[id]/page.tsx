"use client";

import { useEffect, useState } from "react";
import { getCareers, updateCareer } from "@/lib/firestore";
import { useRouter, useParams } from "next/navigation";

export default function EditCareer() {
  const { id } = useParams();
  const router = useRouter();

  const [form, setForm] = useState<any>(null);

  const loadData = async () => {
    const all = await getCareers();
    const job = all.find((c) => c.id === id);
    setForm(job);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    await updateCareer(id as string, {
      ...form,
      salary: Number(form.salary),
    });

    router.push("/admin/careers");
  };

  if (!form) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Edit Job</h1>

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
          name="type"
          className="border p-2 rounded w-full"
          value={form.type}
          onChange={handleChange}
        />

        <input
          name="salary"
          type="number"
          className="border p-2 rounded w-full"
          value={form.salary}
          onChange={handleChange}
        />

        <button className="bg-black text-white px-4 py-2 rounded">
          Update Job
        </button>
      </form>
    </div>
  );
}
