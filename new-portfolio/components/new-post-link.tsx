"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { useSelector } from "react-redux";

export function NewPostLink() {
  const isAuthenticated = useSelector(
    (state: { auth: { status: boolean } }) => state.auth.status,
  );

  if (!isAuthenticated) return null;

  return (
    <Link href="/blogs/add" className="arrow-link text-sm text-accent">
      <Plus size={15} aria-hidden="true" /> New post
    </Link>
  );
}
