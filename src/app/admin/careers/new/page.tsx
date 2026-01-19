"use client";

import { useState } from "react";
import { addCareer } from "@/lib/firestore";
import { useRouter } from "next/navigation";

export default function AddNewCareer() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    type: "",
    salary: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const data = {
      ...form,
      salary: Number(form.salary),
      createdAt: new Date(),
    };

    await addCareer(data);
    router.push("/admin/careers");
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Add New Job</h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
        <input
          name="title"
          placeholder="Job Title"
          className="border p-2 rounded w-full"
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Job Description"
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
          name="type"
          placeholder="Job Type (Full-time / Part-time / Internship)"
          className="border p-2 rounded w-full"
          onChange={handleChange}
        />

        <input
          name="salary"
          type="number"
          placeholder="Salary (Optional)"
          className="border p-2 rounded w-full"
          onChange={handleChange}
        />

        <button className="bg-black text-white px-4 py-2 rounded">
          Add Job
        </button>
      </form>
    </div>
  );
}
