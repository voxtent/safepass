import { Link, useRoute } from "wouter";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ComponentPropsWithoutRef } from "react";
import { ArrowRight } from "lucide-react";
import { ContentLayout } from "@/components/layout/ContentLayout";
import { getBlogPost, getRelatedPosts, type BlogPost } from "@/lib/blogPosts";
import { TOOL_PAGES } from "@shared/toolPages";
import NotFound from "@/pages/not-found";
import { AUTHOR } from "@shared/author";

const CORE_INTERNAL_LINKS = [
  { href: "/", label: "Strong password generator", description: "Create a unique password in your browser" },
  { href: "/password-strength-checker", label: "Password strength checker", description: "Test strength and known breaches privately" },
  { href: "/how-it-works", label: "How SafePass.pro works", description: "Local generation and k-anonymity breach checks" },
  { href: "/password-tips", label: "Password security tips", description: "Reuse, length, managers, and 2FA habits" },
] as const;

function ArticleMeta({ post }: { post: BlogPost }) {
  return (
    <p className="not-prose text-sm text-[#5F6B64] mb-8">
      By <Link href="/about">{post.author}</Link> · Published{" "}
      <time dateTime={post.datePublished}>{post.datePublished}</time>
      {" · "}Updated <time dateTime={post.dateModified}>{post.dateModified}</time>
      {" · "}
      {post.readTime}
    </p>
  );
}

/** Render markdown links as real anchors; open external links safely. */
function MarkdownLink({ href = "", children, ...rest }: ComponentPropsWithoutRef<"a">) {
  const isExternal = /^https?:\/\//i.test(href);
  if (!isExternal && href.startsWith("/")) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {children}
    </a>
  );
}

function FaqSection({ post }: { post: BlogPost }) {
  if (!post.faq.length) return null;
  return (
    <section aria-labelledby="faq-heading" className="mt-12">
      <h2 id="faq-heading">Frequently asked questions</h2>
      {post.faq.map((item) => (
        <div key={item.question}>
          <h3>{item.question}</h3>
          <p>{item.answer}</p>
        </div>
      ))}
    </section>
  );
}

function SourcesSection({ post }: { post: BlogPost }) {
  if (!post.sources.length) return null;
  return (
    <section aria-labelledby="sources-heading" className="mt-12">
      <h2 id="sources-heading">Sources</h2>
      <ul>
        {post.sources.map((source) => (
          <li key={source.url}>
            <a href={source.url} target="_blank" rel="noopener noreferrer">
              {source.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function AuthorBox() {
  return (
    <aside className="not-prose mt-12 sp-card p-5 flex gap-4 items-start" aria-label="About the author">
      <span className="sp-avatar" aria-hidden="true">
        {AUTHOR.name.charAt(0)}
      </span>
      <div>
        <p className="font-semibold text-[#14201A]">
          {AUTHOR.name} <span className="font-normal text-[#5F6B64]">· {AUTHOR.role}</span>
        </p>
        <p className="text-sm text-[#5F6B64] leading-relaxed mt-1">{AUTHOR.bio}</p>
        <Link href="/about" className="text-sm font-medium text-[#B8653F] hover:underline mt-2 inline-block">
          More about SafePass.pro
        </Link>
      </div>
    </aside>
  );
}

function RelatedPostsSection({ slug }: { slug: string }) {
  const related = getRelatedPosts(slug, 3);
  if (!related.length) return null;

  return (
    <section aria-labelledby="related-posts-heading" className="not-prose mt-12 pt-10 border-t border-[#E6E0D6]">
      <h2 id="related-posts-heading" className="text-2xl font-bold text-[#14201A] mb-2">
        Keep reading
      </h2>
      <p className="text-sm text-[#5F6B64] mb-6">More SafePass.pro guides on passwords, breaches, and account security.</p>
      <ul className="grid gap-3 sm:grid-cols-1">
        {related.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="safepass-link-card">
              <span className="flex flex-col gap-1 min-w-0">
                <span className="font-semibold text-[#14201A]">{post.title}</span>
                <span className="text-sm text-[#5F6B64] line-clamp-2">{post.description}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#B8653F]" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4">
        <Link href="/blog" className="text-[#B8653F] font-semibold text-sm inline-flex items-center gap-1 hover:underline">
          View all blog articles <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </p>
    </section>
  );
}

function ExploreToolsSection() {
  return (
    <section aria-labelledby="explore-tools-heading" className="not-prose mt-12 pt-10 border-t border-[#E6E0D6]">
      <h2 id="explore-tools-heading" className="text-2xl font-bold text-[#14201A] mb-2">
        Explore SafePass.pro tools
      </h2>
      <p className="text-sm text-[#5F6B64] mb-6">
        Free browser-based tools — generate, check, and learn without creating an account.
      </p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {CORE_INTERNAL_LINKS.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="safepass-link-card">
              <span className="flex flex-col gap-1 min-w-0">
                <span className="font-semibold text-[#14201A]">{item.label}</span>
                <span className="text-sm text-[#5F6B64]">{item.description}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#B8653F]" aria-hidden="true" />
            </Link>
          </li>
        ))}
        {TOOL_PAGES.filter((tool) => tool.path !== "/password-strength-checker").map((tool) => (
          <li key={tool.path}>
            <Link href={tool.path} className="safepass-link-card">
              <span className="flex flex-col gap-1 min-w-0">
                <span className="font-semibold text-[#14201A]">{tool.label}</span>
                <span className="text-sm text-[#5F6B64] line-clamp-2">{tool.description}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#B8653F]" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function BlogPostRouter() {
  const [, params] = useRoute("/blog/:slug");
  const post = params?.slug ? getBlogPost(params.slug) : undefined;

  if (!post) return <NotFound />;

  return (
    <ContentLayout
      title={`${post.title} | SafePass.pro`}
      description={post.description}
      path={`/blog/${post.slug}`}
      h1={post.h1}
      intro={post.intro}
      injectClientSchema={false}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Blog", href: "/blog" },
        { label: post.title },
      ]}
    >
      <ArticleMeta post={post} />
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ a: MarkdownLink }}>
        {post.body}
      </ReactMarkdown>
      <FaqSection post={post} />
      <AuthorBox />
      <RelatedPostsSection slug={post.slug} />
      <ExploreToolsSection />
      <SourcesSection post={post} />
    </ContentLayout>
  );
}
