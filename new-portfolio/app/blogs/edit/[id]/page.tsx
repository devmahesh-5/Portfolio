"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AuthProvider } from "@/app/Providers";
import { useRouter, useParams } from "next/navigation";
import { useSelector } from "react-redux";

const Postform = dynamic(() => import("@/Forms/BlogForm"), { ssr: false });

interface BlogPost {
  _id: string;
  title: string;
  content: string;
  readTime: string;
  tags: string[];
  category: string;
  thumbnail: string | null;
  author: string;
  view: number;
  createdAt: string;
  updatedAt: string;
  image: string;
}

function EditBlogForm() {
  const authStatus = useSelector(
    (state: { auth: { status: boolean } }) => state.auth.status,
  );
  const router = useRouter();

  useEffect(() => {
    if (!authStatus) router.back();
  }, [authStatus, router]);

  const params = useParams();
  const id = params.id;

  const [post, setPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    if (!id) {
      router.back();
      return;
    }

    let cancelled = false;
    fetch(`/api/blogs/${id}`)
      .then((response) => response.json())
      .then((data: { blog: BlogPost }) => {
        if (!cancelled) setPost(data.blog);
      })
      .catch((error: unknown) => {
        console.error("Error fetching blog post:", error);
      });

    return () => {
      cancelled = true;
    };
  }, [id, router]);

  const formPost = post
    ? {
        _id: post._id,
        title: post.title,
        content: post.content,
        readTime: post.readTime,
        tags: post.tags.map((tag) => tag.trim()),
        category: post.category,
        image: post.thumbnail ? post.thumbnail : "",
      }
    : undefined;

  return <Postform post={formPost} />;
}

export default function EditBlog() {
  return (
    <AuthProvider>
      <EditBlogForm />
    </AuthProvider>
  );
}
