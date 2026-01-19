"use client";

import { useEffect, useState } from "react";
import { getTestimonials, deleteTestimonial } from "@/lib/firestore";
import Link from "next/link";

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<any[]>([]);

  const loadData = async () => {
    const data = await getTestimonials();
    setTestimonials(data);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this testimonial?")) {
      await deleteTestimonial(id);
      loadData();
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Testimonials</h1>

        <Link
          href="/admin/testimonials/new"
          className="bg-black text-white px-4 py-2 rounded"
        >
          Add New Testimonial
        </Link>
      </div>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Rating</th>
            <th className="border p-2">Message</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {testimonials.map((t) => (
            <tr key={t.id}>
              <td className="border p-2">{t.name}</td>
              <td className="border p-2">{t.rating}</td>
              <td className="border p-2">{t.message.slice(0, 40)}...</td>

              <td className="border p-2 space-x-4">
                <Link
                  href={`/admin/testimonials/edit/${t.id}`}
                  className="text-blue-600"
                >
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(t.id)}
                  className="text-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
