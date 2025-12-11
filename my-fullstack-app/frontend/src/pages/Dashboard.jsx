import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  async function load() {
    try {
      const res = await api.get("/api/items");
      setItems(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => { load(); }, []);

  async function create(e) {
    e.preventDefault();
    try {
      const res = await api.post("/api/items", { title, description: desc });
      setItems(prev => [res.data, ...prev]);
      setTitle(""); setDesc("");
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Dashboard</h2>

      <form onSubmit={create} className="mb-4 space-y-2 max-w-lg">
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" className="w-full p-2 border rounded" />
        <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Description" className="w-full p-2 border rounded" />
        <button className="py-2 px-4 bg-indigo-600 text-white rounded">Create Item</button>
      </form>

      <div className="grid gap-4">
        {items.map(item => (
          <div key={item._id} className="p-4 bg-white rounded shadow">
            <h3 className="font-semibold">{item.title}</h3>
            <p className="text-sm text-gray-600">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
