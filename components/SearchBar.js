"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchBar({ value = "", onChange, className = "" }) {
  const [search, setSearch] = useState(value); const router = useRouter();
  function change(event) { setSearch(event.target.value); if (onChange) onChange(event.target.value); }
  function submit(event) { event.preventDefault(); if (!onChange) router.push(`/opportunities?search=${encodeURIComponent(search)}`); }
  return <form className={`search-bar ${className}`} onSubmit={submit}><span aria-hidden="true">⌕</span><input value={search} onChange={change} placeholder="Search opportunities, skills, or organizations" aria-label="Search opportunities" /><button className="button" type="submit">Search</button></form>;
}
