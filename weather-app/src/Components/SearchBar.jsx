import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";

export default function SearchBar({ onSearch }) {
  const [q, setQ] = useState("");
  const submit = (e)=>{ e.preventDefault(); if(!q.trim()) return; onSearch(q.trim()); setQ(""); };
  return (
    <form onSubmit={submit} className="flex items-center gap-2">
      <div className="flex items-center flex-1 bg-white/6 rounded-full px-3 py-2">
        <FaSearch className="text-white/70 mr-3" />
        <input placeholder="Search city" value={q} onChange={(e)=>setQ(e.target.value)} className="bg-transparent outline-none text-white placeholder-white" />
      </div>
    </form>
  );
}
