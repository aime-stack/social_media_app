import { useState } from "react";

import { StoriesBar, HomeFeedCard } from "@/components/shared";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useHomeFeed } from "@/hooks/useSocialData";
import { useUserContext } from "@/context/AuthContext";

const Home = () => {
  const { tabs, promotedPost } = useHomeFeed();
  const [activeTab, setActiveTab] = useState("discover");
  const { user } = useUserContext();

  // Mock stats for hero section
  const stats = [
    { label: "Posts", value: "1.2K" },
    { label: "Followers", value: "8.5K" },
    { label: "Following", value: "342" },
  ];

  return (
    <div className="flex flex-1 w-full">
      <div className="home-container">
        <div className="home-posts">
          {/* Stories Section - First, Standalone */}
          <div className="w-full mb-6">
            <StoriesBar />
          </div>

          {/* Hero Section */}
          <section className="flex w-full flex-col gap-6 rounded-card-lg bg-gradient-to-br from-white via-[#fafbfc] to-[#f5f7fa] border border-slate-200/60 px-4 sm:px-6 py-6 sm:py-7 glass-shadow-elevated">
            {/* Greeting */}
            <div className="flex flex-col gap-3">
              <p className="text-sm label-uppercase text-slate-500">
                Hello, {user?.name || "SocialWave"}
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                Welcome to your Social Space
              </h1>
              <p className="text-slate-600 text-sm sm:text-base">
                Catch up with your circle, share a vibe, and discover new drops.
              </p>
            </div>

            {/* Stats Pills */}
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-full bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-100/60 px-3 sm:px-4 py-1.5 sm:py-2"
                >
                  <span className="text-xs label-uppercase text-purple-600 mr-2">
                    {stat.label}
                  </span>
                  <span className="text-sm font-bold text-slate-900">{stat.value}</span>
                </div>
              ))}
            </div>

            {/* CTA Row */}
            <div className="flex flex-wrap gap-2 sm:gap-3">
              <button className="rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] hover:shadow-lg hover:scale-105 transition-all focus-soft">
                Create Post
              </button>
              <button className="rounded-full bg-white border border-slate-300 text-slate-700 px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] hover:bg-slate-50 transition-colors focus-soft">
                Explore
              </button>
              <button className="rounded-full bg-white border border-slate-300 text-slate-700 px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] hover:bg-slate-50 transition-colors focus-soft">
                Messages
              </button>
            </div>
          </section>

          {promotedPost && (
            <article className="w-full rounded-card-lg bg-white border border-slate-200/60 overflow-hidden glass-shadow transition-all hover:shadow-lg hover:-translate-y-0.5">
              <header className="flex items-center justify-between gap-2 sm:gap-3 p-4 sm:p-5 pb-3 sm:pb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={promotedPost.avatarUrl}
                    alt={promotedPost.author}
                    className="h-11 w-11 rounded-full object-cover border-2 border-slate-100"
                  />
                  <div>
                    <p className="body-bold text-slate-900">{promotedPost.author}</p>
                    <p className="text-sm text-slate-500">
                      @{promotedPost.username} · {promotedPost.time}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-gradient-to-r from-amber-100 to-orange-100 border border-amber-200/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-amber-700">
                  Featured
                </span>
              </header>

              <div className="relative w-full overflow-hidden">
                <img
                  src={promotedPost.imageUrl}
                  alt="featured"
                  className="w-full h-auto max-h-[500px] object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between rounded-t-3xl bg-gradient-to-t from-black/60 via-black/40 to-transparent px-5 py-4 backdrop-blur-sm">
                  <div className="flex items-center gap-5 text-white text-sm">
                    <span className="flex items-center gap-2 font-medium">
                      <img
                        src="/assets/icons/like.svg"
                        alt="likes"
                        className="h-5 w-5 invert"
                      />
                      72k
                    </span>
                    <span className="flex items-center gap-2 font-medium">
                      <img
                        src="/assets/icons/chat.svg"
                        alt="comments"
                        className="h-5 w-5 invert"
                      />
                      9k
                    </span>
                    <span className="flex items-center gap-2 font-medium">
                      <img
                        src="/assets/icons/save.svg"
                        alt="saved"
                        className="h-5 w-5 invert"
                      />
                      199
                    </span>
                  </div>
                  <button className="rounded-full bg-white/95 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-slate-900 hover:bg-white transition-colors shadow-sm">
                    Follow
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-5 pt-3 sm:pt-4">
                <p className="text-sm sm:text-base text-slate-800">{promotedPost.text}</p>
              </div>
            </article>
          )}

          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full space-y-4 sm:space-y-6"
          >
            <TabsList className="grid w-full grid-cols-3 gap-2 sm:gap-3 rounded-card bg-slate-100/80 p-1.5 sm:p-2 border border-slate-200/60">
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="rounded-card px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-slate-600 data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm transition-all focus-soft"
                >
                  <span className="truncate">{tab.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {tabs.map((tab) => (
              <TabsContent key={tab.id} value={tab.id} className="mt-0">
                {tab.posts.length === 0 ? (
                  <p className="mt-10 w-full text-center text-slate-500">
                    No posts available
                  </p>
                ) : (
                  <ul className="flex flex-col gap-5">
                    {tab.posts.map((post) => (
                      <li key={post.id}>
                        <HomeFeedCard post={post} />
                      </li>
                    ))}
                  </ul>
                )}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Home;
