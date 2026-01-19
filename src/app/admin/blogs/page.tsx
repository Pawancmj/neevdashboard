"use client";

import { useEffect, useState } from "react";
import { getBlogs, deleteBlog } from "@/lib/firestore";
import Link from "next/link";

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<any[]>([]);

  const loadData = async () => {
    const data = await getBlogs();
    setBlogs(data);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this blog?")) {
      await deleteBlog(id);
      loadData();
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Blogs</h1>

        <Link
          href="/admin/blogs/new"
          className="bg-black text-white px-4 py-2 rounded"
        >
          Add New Blog
        </Link>
      </div>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Title</th>
            <th className="border p-2">Category</th>
            <th className="border p-2">Author</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {blogs.map((b) => (
            <tr key={b.id}>
              <td className="border p-2">{b.title}</td>
              <td className="border p-2">{b.category}</td>
              <td className="border p-2">{b.author}</td>

              <td className="border p-2 space-x-4">
                <Link
                  href={`/admin/blogs/edit/${b.id}`}
                  className="text-blue-600"
                >
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(b.id)}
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
