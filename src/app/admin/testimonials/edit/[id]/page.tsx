"use client";

import { useEffect, useState } from "react";
import { getTestimonials, updateTestimonial } from "@/lib/firestore";
import { useRouter, useParams } from "next/navigation";

export default function EditTestimonial() {
  const { id } = useParams();
  const router = useRouter();

  const [form, setForm] = useState<any>(null);

  const loadData = async () => {
    const all = await getTestimonials();
    const single = all.find((t) => t.id === id);
    setForm(single);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    await updateTestimonial(id as string, {
      ...form,
      rating: Number(form.rating),
    });

    router.push("/admin/testimonials");
  };

  if (!form) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Edit Testimonial</h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
        <input
          name="name"
          className="border p-2 rounded w-full"
          value={form.name}
          onChange={handleChange}
        />

        <textarea
          name="message"
          className="border p-2 rounded w-full"
          rows={4}
          value={form.message}
          onChange={handleChange}
        />

        <input
          name="rating"
          type="number"
          className="border p-2 rounded w-full"
          value={form.rating}
          min="1"
          max="5"
          onChange={handleChange}
        />

        <button className="bg-black text-white px-4 py-2 rounded">
          Update Testimonial
        </button>
      </form>
    </div>
  );
}
