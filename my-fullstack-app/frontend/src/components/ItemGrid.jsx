import React from "react";
import ItemCard from "./ItemCard";

export default function ItemGrid({ items, onOpen }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map(it => <ItemCard key={it._id} item={it} onOpen={onOpen} />)}
    </div>
  );
}
