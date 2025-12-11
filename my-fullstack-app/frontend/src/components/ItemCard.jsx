import React from "react";

export default function ItemCard({ item, onOpen }) {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="p-4">
        <h3 className="font-semibold">{item.title}</h3>
        <p className="text-sm text-gray-600 mt-1">{item.description}</p>
      </div>
      <div className="px-4 pb-4 flex justify-between items-center">
        <small className="text-xs text-gray-500">{new Date(item.createdAt).toLocaleString()}</small>
        <button onClick={() => onOpen(item)} className="text-indigo-600 text-sm">Open</button>
      </div>
    </div>
  );
}
