"use client";

import { useState } from "react";
import { addTestimonial } from "@/lib/firestore";
import { useRouter } from "next/navigation";

export default function AddNewTestimonial() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    message: "",
    rating: 5,
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const data = {
      ...form,
      rating: Number(form.rating),
      createdAt: new Date(),
    };

    await addTestimonial(data);
    router.push("/admin/testimonials");
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Add Testimonial</h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
        <input
          name="name"
          placeholder="Customer Name"
          className="border p-2 rounded w-full"
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Message"
          className="border p-2 rounded w-full"
          rows={4}
          onChange={handleChange}
          required
        />

        <input
          name="rating"
          type="number"
          min="1"
          max="5"
          placeholder="Rating (1-5)"
          className="border p-2 rounded w-full"
          onChange={handleChange}
        />

        <button className="bg-black text-white px-4 py-2 rounded">
          Add Testimonial
        </button>
      </form>
    </div>
  );
}
