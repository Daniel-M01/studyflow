"use client";

import { useEffect, useState } from "react";

export default function CourseForm({
  onSubmit,
  initialData,
  isEditing,
  onCancel,
}) {
  const [name, setName] = useState("");
  const [instructor, setInstructor] = useState("");
  const [term, setTerm] = useState("");

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setInstructor(initialData.instructor);
      setTerm(initialData.term);
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !instructor || !term) return;

    onSubmit({ name, instructor, term });

    if (!isEditing) {
      setName("");
      setInstructor("");
      setTerm("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mb-6">
      <input
        className="w-full border p-2 rounded"
        placeholder="Course Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="w-full border p-2 rounded"
        placeholder="Instructor"
        value={instructor}
        onChange={(e) => setInstructor(e.target.value)}
      />

      <input
        className="w-full border p-2 rounded"
        placeholder="Term (e.g. Fall 2025)"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
      />

      <div className="flex gap-3">
        <button className="bg-black text-white px-4 py-2 rounded">
          {isEditing ? "Update Course" : "Add Course"}
        </button>

        {isEditing && (
          <button
            type="button"
            onClick={onCancel}
            className="border px-4 py-2 rounded"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
