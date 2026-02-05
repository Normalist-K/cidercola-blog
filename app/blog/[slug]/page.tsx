import { notFound } from "next/navigation";
import { MDXContent } from "@/app/components/mdx";
import { unstable_noStore as noStore } from "next/cache";
import { SectionTitlePill } from "@/app/components/SectionTitlePill";
import { HorizontalLine } from "@/app/components/HorizontalLine";
import { posts } from "#site/content";
import { getRelatedBlogPosts } from "@/app/lib/utils";
import { FeaturedBlogCard } from "@/app/components/FeaturedBlogCard";
import { BgGradient } from "@/app/components/BgGradient";
import readingDuration from "reading-duration";
import clsx from "clsx";
import { Metadata, ResolvingMetadata } from "next";

interface BlogPageProps {
  params: Promise<{
    slug: string;
  }>;
}

function formatDate(date: string) {
  noStore();
  let currentDate = new Date();
  if (!date.includes("T")) {
    date = `${date}T00:00:00`;
  }
  let targetDate = new Date(date);

  let yearsAgo = currentDate.getFullYear() - targetDate.getFullYear();
  let monthsAgo = currentDate.getMonth() - targetDate.getMonth();
  let daysAgo = currentDate.getDate() - targetDate.getDate();

  let formattedDate = "";

  if (yearsAgo > 0) {
    formattedDate = `${yearsAgo}년 전`;
  } else if (monthsAgo > 0) {
    formattedDate = `${monthsAgo}개월 전`;
  } else if (daysAgo > 0) {
    formattedDate = `${daysAgo}일 전`;
  } else {
    formattedDate = "오늘";
  }

  let fullDate = targetDate.toLocaleString("ko-KR", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return `${fullDate} (${formattedDate})`;
}

async function getPostFromParams(params: BlogPageProps["params"]) {
  const { slug } = await params;
  const post = posts.find((post) => post.slug === slug);

  if (!post) {
    notFound();
  }

  return post;
}

export default async function BlogPage({ params }: BlogPageProps) {
  const post = await getPostFromParams(params);
  const similarPosts = getRelatedBlogPosts(post);

  const readingTime = readingDuration(post.code, {
    wordsPerMinute: 200,
    emoji: false,
  });

  return (
    <>
      <article className="space-y-12">
        {/* Article Header */}
        <div className="wrapper mt-12 space-y-6">
          <div className="flex flex-wrap gap-2">
            {post.categories.slice(0, 3).map((category, index) => (
              <div
                key={index}
                className="inline-flex rounded-full border border-indigo-500 px-3 py-1 text-center text-xs uppercase text-indigo-600"
              >
                <span>#{category}</span>
              </div>
            ))}
          </div>
          <h1 className="max-w-3xl text-3xl font-medium leading-tight tracking-tight text-text-primary md:text-4xl md:leading-[50px]">
            {post.title}
          </h1>
          <p className="max-w-2xl leading-7 text-text-secondary">
            {post.summary}
          </p>

          {/* Article metadata */}
          <div className="flex items-center gap-4 text-sm text-text-secondary">
            <div className="flex items-center gap-1.5">
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M4.75 8.75C4.75 7.64543 5.64543 6.75 6.75 6.75H17.25C18.3546 6.75 19.25 7.64543 19.25 8.75V17.25C19.25 18.3546 18.3546 19.25 17.25 19.25H6.75C5.64543 19.25 4.75 18.3546 4.75 17.25V8.75Z"
                ></path>
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M8 4.75V8.25"
                ></path>
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M16 4.75V8.25"
                ></path>
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M7.75 10.75H16.25"
                ></path>
              </svg>
              <p>{formatDate(post.publishedAt)}</p>
            </div>
            <div className="flex items-center gap-1.5">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5.75 4.75H18.25M6.75 4.75H17.25V6C17.25 8.89949 14.8995 11.25 12 11.25C9.10051 11.25 6.75 8.8995 6.75 6V4.75Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
                <path
                  d="M9 10H15"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
                <path
                  d="M5.75 19.25H18.25M6.75 19.25H17.25V17.5C17.25 14.6005 14.8995 12.25 12 12.25C9.10051 12.25 6.75 14.6005 6.75 17.5V19.25Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
              <p>{readingTime}</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="wrapper z-10">
          <MDXContent code={post.code} />
        </div>

        {/* Similar Posts */}
        <section className="space-y-16">
          <div className="relative space-y-4">
            <span className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2">
              <BgGradient />
            </span>
            <SectionTitlePill title="관련 글" />
            <h2 className="mx-auto max-w-lg text-balance text-center text-3xl font-medium leading-10 tracking-tighter text-text-primary">
              이런 글도 있어요
            </h2>
          </div>

          <div className="z-10">
            <ul className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3">
              <HorizontalLine />
              {similarPosts.length > 0 ? (
                <>
                  {similarPosts.slice(0, 3).map((post, index) => (
                    <FeaturedBlogCard
                      key={post.slug}
                      slug={post.slug}
                      imageName={post.imageName}
                      title={post.title}
                      summary={post.summary}
                      className={clsx(index === 2 && "hidden sm:hidden lg:block")}
                    />
                  ))}
                </>
              ) : (
                <p>관련 글이 없습니다</p>
              )}
            </ul>
            <HorizontalLine />
          </div>
        </section>
      </article>
    </>
  );
}

export async function generateMetadata(
  { params }: BlogPageProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const slug = (await params).slug;

  const post = posts.find((post) => post.slug === slug);

  if (!post) {
    return {
      title: "글을 찾을 수 없습니다",
    };
  }

  const previousImages = (await parent)?.openGraph?.images || [];

  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.publishedAt,
      authors: ["사이다와콜라"],
      images: [
        {
          url: `/api/og?title=${encodeURIComponent(post.title)}&summary=${encodeURIComponent(post.summary)}`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
        ...previousImages,
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.summary,
      images: [
        `/api/og?title=${encodeURIComponent(post.title)}&summary=${encodeURIComponent(post.summary)}`,
      ],
    },
  };
}
