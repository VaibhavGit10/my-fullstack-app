import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import api from "../services/api";

const schema = z.object({
  title: z.string().min(1, "Title required"),
  description: z.string().optional()
});

export default function CreateItemForm({ onCreated }) {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm({
    resolver: zodResolver(schema)
  });

  async function onSubmit(data) {
    const res = await api.post("/api/items", data);
    onCreated?.(res.data);
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
      <div>
        <input {...register("title")} placeholder="Title" className="w-full p-2 border rounded" />
        {errors.title && <p className="text-xs text-red-500">{errors.title.message}</p>}
      </div>
      <div>
        <textarea {...register("description")} placeholder="Description" className="w-full p-2 border rounded" />
      </div>
      <button disabled={isSubmitting} className="py-2 px-4 bg-indigo-600 text-white rounded">
        {isSubmitting ? "Saving..." : "Create"}
      </button>
    </form>
  );
}
