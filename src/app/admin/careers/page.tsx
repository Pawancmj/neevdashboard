"use client";

import { useEffect, useState } from "react";
import { getCareers, deleteCareer } from "@/lib/firestore";
import Link from "next/link";

export default function CareersPage() {
  const [careers, setCareers] = useState<any[]>([]);

  const loadData = async () => {
    const data = await getCareers();
    setCareers(data);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this job opening?")) {
      await deleteCareer(id);
      loadData();
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Job Openings</h1>

        <Link
          href="/admin/careers/new"
          className="bg-black text-white px-4 py-2 rounded"
        >
          Add New Job
        </Link>
      </div>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Title</th>
            <th className="border p-2">Location</th>
            <th className="border p-2">Type</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {careers.map((c) => (
            <tr key={c.id}>
              <td className="border p-2">{c.title}</td>
              <td className="border p-2">{c.location}</td>
              <td className="border p-2">{c.type}</td>

              <td className="border p-2 space-x-4">
                <Link
                  href={`/admin/careers/edit/${c.id}`}
                  className="text-blue-600"
                >
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(c.id)}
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
