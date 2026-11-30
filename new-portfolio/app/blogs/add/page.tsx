"use client";

import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { AuthProvider } from "@/app/Providers";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";

const Postform = dynamic(() => import("@/Forms/BlogForm"), { ssr: false });

function AddBlogForm() {
  const authStatus = useSelector(
    (state: { auth: { status: boolean } }) => state.auth.status,
  );
  const router = useRouter();

  useEffect(() => {
    if (!authStatus) router.back();
  }, [authStatus, router]);

  return <Postform />;
}

export default function AddBlogs() {
  return (
    <AuthProvider>
      <AddBlogForm />
    </AuthProvider>
  );
}
