import type { Metadata } from "next";
import { ReduxProvider } from "@/app/Providers";
import { BlogPostView } from "@/components/blog-post-view";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Blog post",
  robots: { index: false, follow: true },
};

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ title: string }>;
}) {
  const { title } = await params;
  return (
    <SiteShell>
      <ReduxProvider>
        <BlogPostView key={title} id={title} />
      </ReduxProvider>
    </SiteShell>
  );
}
