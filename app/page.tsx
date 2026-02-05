import { BgGradient } from "./components/BgGradient";
import { fetchAndSortBlogPosts } from "./lib/utils";
import { FeaturedBlogCard } from "./components/FeaturedBlogCard";
import { AnimatedProfilePicture } from "./components/AnimatedProfilePicture";
import { AnimatedText } from "./components/AnimatedText";
import { GridWrapper } from "./components/GridWrapper";
import clsx from "clsx";

export default async function Home() {
  const allPublishedBlogPosts = await fetchAndSortBlogPosts();
  const featuredArticles = allPublishedBlogPosts.slice(0, 6);

  const PROFILE_DELAY = 0;
  const HEADING_DELAY = PROFILE_DELAY + 0.2;
  const PARAGRAPH_DELAY = HEADING_DELAY + 0.1;

  return (
    <section>
      <AnimatedProfilePicture delay={PROFILE_DELAY} />
      <div className="mt-6 space-y-10 md:mt-0 md:space-y-16">
        <section>
          <div className="relative text-balance">
            <GridWrapper>
              <AnimatedText
                as="h1"
                delay={HEADING_DELAY}
                className="mx-auto max-w-2xl text-center text-4xl font-medium leading-tight tracking-tighter text-text-primary md:text-6xl md:leading-[64px]"
              >
                안녕하세요, <br />
                사이다와콜라입니다!
              </AnimatedText>
            </GridWrapper>
            <GridWrapper>
              <div className="mt-4 text-center md:mt-8">
                <AnimatedText
                  as="p"
                  delay={PARAGRAPH_DELAY}
                  className="leading-8 text-text-secondary"
                >
                  사회보장법 변호사로 일하며, 법률과 복지, 육아와 일상의 이야기를 기록합니다.
                  앞으로 10년간 꾸준히 이어갈 세 가지 테마 — 연구, 기록, 교육 — 을 이곳에 담겠습니다.
                </AnimatedText>
              </div>
            </GridWrapper>
          </div>
        </section>

        {/* Blog Section */}
        <section className="relative space-y-10 md:space-y-16">
          <div className="relative space-y-4 text-balance">
            <span className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2">
              <BgGradient />
            </span>
            <GridWrapper>
              <div className="text-center text-sm font-medium text-indigo-600">
                <span>블로그</span>
              </div>
            </GridWrapper>
            <GridWrapper>
              <h2 className="mx-auto max-w-lg text-center text-3xl font-medium leading-10 tracking-tighter text-text-primary md:text-4xl">
                법률복지와 일상의 이야기
              </h2>
            </GridWrapper>
          </div>

          <div className="z-10">
            <GridWrapper>
              <ul className="z-50 grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3">
                {featuredArticles.length > 0 ? (
                  <>
                    {featuredArticles.map((post, index) => (
                      <FeaturedBlogCard
                        key={post.slug}
                        slug={post.slug}
                        imageName={post.imageName}
                        title={post.title}
                        summary={post.summary}
                        className={clsx(
                          // Hide the fourth+ article on mobile
                          index >= 3 && "hidden md:block",
                        )}
                      />
                    ))}
                  </>
                ) : (
                  <p>아직 글이 없습니다...</p>
                )}
              </ul>
            </GridWrapper>
          </div>
        </section>

        {/* About Section */}
        <section className="relative space-y-10 md:space-y-16">
          <div className="space-y-4 text-balance">
            <GridWrapper>
              <div className="text-center text-sm font-medium text-indigo-600">
                <span>소개</span>
              </div>
            </GridWrapper>
            <GridWrapper>
              <h2 className="mx-auto max-w-lg text-center text-3xl font-medium leading-10 tracking-tighter text-text-primary md:text-4xl">
                10년 기록 프로젝트
              </h2>
            </GridWrapper>
            <GridWrapper>
              <div className="mx-auto max-w-2xl text-center text-text-secondary leading-8 mt-4">
                <p className="mb-4">
                  <strong>1. 연구</strong> — 사회보장 현장의 목소리를 법학으로 풀어내기
                </p>
                <p className="mb-4">
                  <strong>2. 기록</strong> — 생애 회고를 돕는 이야기 수집
                </p>
                <p>
                  <strong>3. 교육</strong> — 법률복지 지식 나누기
                </p>
              </div>
            </GridWrapper>
          </div>
        </section>
      </div>
    </section>
  );
}
