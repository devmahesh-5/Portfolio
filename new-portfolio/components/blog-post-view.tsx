"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Clock, Edit3, Share2 } from "lucide-react";
import { useSelector } from "react-redux";

type Post = {
  _id: string;
  slug?: string;
  title: string;
  content: string;
  createdAt?: string;
  category?: string;
  readTime?: string;
  tags?: string[];
  thumbnail?: string;
  author?: string;
  view?: number;
};

function formatDate(value?: string) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function BlogPostView({ id }: { id: string }) {
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);
  const viewed = useRef<string | null>(null);
  const isAuthenticated = useSelector(
    (state: { auth: { status: boolean } }) => state.auth.status,
  );

  useEffect(() => {
    let cancelled = false;

    fetch(`/api/blogs/${encodeURIComponent(id)}`)
      .then((response) => {
        if (!response.ok) throw new Error("Post not found");
        return response.json();
      })
      .then((data: { blog?: Post }) => {
        if (!cancelled) setPost(data.blog ?? null);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  useEffect(() => {
    if (!post || viewed.current === post._id) return;
    viewed.current = post._id;
    fetch(`/api/blogs/${post._id}/views`, { method: "PATCH" }).catch(() => {
      // View counting is best-effort.
    });
  }, [post]);

  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  if (loading) {
    return <p className="meta py-16">Loading note…</p>;
  }

  if (error || !post) {
    return (
      <div className="py-16">
        <h1 className="text-2xl font-semibold">Note not found</h1>
        <p className="mt-2 text-sm text-muted">This post may have been moved or deleted.</p>
        <Link href="/notes" className="arrow-link mt-6 inline-flex text-sm text-accent">
          <ArrowLeft size={15} aria-hidden="true" /> All notes
        </Link>
      </div>
    );
  }

  return (
    <article className="py-10">
      <Link href="/notes" className="arrow-link text-sm text-muted hover:text-accent">
        <ArrowLeft size={15} aria-hidden="true" /> Notes
      </Link>

      <p className="meta mt-8">
        {formatDate(post.createdAt)}
        {post.category ? ` · ${post.category}` : ""}
        {post.readTime ? (
          <>
            {" · "}
            <Clock size={12} className="inline align-[-2px]" aria-hidden="true" /> {post.readTime}
          </>
        ) : null}
      </p>

      <h1 className="mt-3 text-[2rem] font-semibold leading-tight tracking-tight sm:text-[2.25rem]">
        {post.title}
      </h1>

      {post.author && <p className="meta mt-4">By {post.author}</p>}

      {post.thumbnail && (
        <Image
          src={post.thumbnail}
          alt=""
          width={800}
          height={420}
          className="mt-8 aspect-[2/1] w-full rounded-lg border border-border object-cover"
          priority
        />
      )}

      <div className="blog-content mt-8" dangerouslySetInnerHTML={{ __html: post.content }} />

      {post.tags && post.tags.length > 0 && (
        <div className="mt-10 border-t border-border pt-5">
          <p className="meta">{post.tags.map((tag) => `#${tag}`).join("  ")}</p>
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-muted">
        <button type="button" onClick={share} className="arrow-link hover:text-accent">
          <Share2 size={14} aria-hidden="true" /> {copied ? "Link copied" : "Copy link"}
        </button>
        {isAuthenticated && (
          <a
            href={`/blogs/edit/${post._id}`}
            className="arrow-link hover:text-accent"
          >
            <Edit3 size={14} aria-hidden="true" /> Edit
          </a>
        )}
        <Link href="/notes" className="arrow-link hover:text-accent">
          All notes <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
