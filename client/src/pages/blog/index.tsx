import { Link } from "wouter";
import { ContentLayout } from "@/components/layout/ContentLayout";
import { BLOG_POSTS } from "@/lib/blogPosts";
import { ArrowRight } from "lucide-react";

const tagColors = ["#0A1F13", "#1a2744", "#2d1b14"];

export default function BlogIndex() {
  return (
    <ContentLayout
      title="Password Security Blog | SafePass.pro"
      description="Guides on password managers, phishing detection, two-factor authentication, and practical steps to protect your online accounts."
      path="/blog"
      h1="Password Security Blog"
      intro="Practical guides to help you protect your accounts, avoid scams, and build better security habits."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Blog" },
      ]}
    >
      <div className="not-prose grid gap-8">
        {BLOG_POSTS.map((post, i) => (
          <article key={post.slug} className="safepass-card overflow-hidden group">
            <div
              className="h-32 p-4 flex items-end"
              style={{ backgroundColor: tagColors[i % tagColors.length] }}
            >
              <span className="text-[#FAF8F4] text-xs font-bold">
                {post.datePublished}
              </span>
            </div>
            <div className="p-6">
              <h2 className="text-xl font-bold text-[#14201A] mb-2 group-hover:text-[#B8653F] transition-colors">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="text-[#5F6B64] text-sm mb-4 leading-relaxed">{post.description}</p>
              <Link
                href={`/blog/${post.slug}`}
                className="text-[#B8653F] font-semibold text-sm inline-flex items-center gap-2"
                aria-label={`Read article: ${post.title}`}
              >
                Read article <ArrowRight size={14} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </ContentLayout>
  );
}
