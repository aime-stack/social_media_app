import { useState } from "react";

import {
  QuickPostComposer,
  StoriesBar,
  HomeFeedCard,
} from "@/components/shared";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useHomeFeed } from "@/hooks/useSocialData";

const Home = () => {
  const { tabs, promotedPost } = useHomeFeed();
  const [activeTab, setActiveTab] = useState("recent");

  return (
    <div className="flex flex-1">
      <div className="home-container">
        <div className="home-posts">
          {/* Status / welcome banner */}
          <div className="w-full bg-dark-2 border border-dark-4 rounded-2xl px-4 py-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-green-500/10 flex-center">
              <img
                src="/assets/icons/home.svg"
                alt="status"
                className="w-5 h-5 invert-white"
              />
            </div>
            <p className="small-medium text-light-2">
              Write in your heart that every day is the best day in the year.
            </p>
          </div>

          {/* Stories strip */}
          <div className="mt-6 w-full">
            <StoriesBar />
          </div>

          {/* Quick composer */}
          <div className="mt-6 w-full">
            <QuickPostComposer />
          </div>

          <div className="h-px bg-dark-4 my-8" />
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-dark-2 mb-6">
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="data-[state=active]:bg-primary-500 data-[state=active]:text-white"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {tabs.map((tab) => (
              <TabsContent key={tab.id} value={tab.id} className="mt-0">
                {tab.posts.length === 0 ? (
                  <p className="text-light-4 text-center w-full mt-10">
                    No posts available
                  </p>
                ) : (
                  <ul className="flex flex-col gap-6">
                    {tab.posts.map((post) => (
                      <li key={post.id}>
                        <HomeFeedCard post={post} />
                      </li>
                    ))}
                  </ul>
                )}

                {tab.id === "recent" && promotedPost && (
                  <div className="mt-10 w-full">
                    <div className="flex items-center gap-2 mb-4">
                      <img
                        src="/assets/icons/posts.svg"
                        alt="promoted"
                        className="w-5 h-5 invert-white"
                      />
                      <h3 className="small-semibold text-orange-400">
                        Promoted Posts
                      </h3>
                    </div>

                    <div className="bg-dark-2 border border-dark-4 rounded-2xl overflow-hidden">
                      <div className="px-4 pt-4 flex items-center gap-3">
                        <img
                          src={promotedPost.avatarUrl}
                          alt={promotedPost.author}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div className="flex flex-col">
                          <p className="small-semibold text-light-1">
                            {promotedPost.author}
                          </p>
                          <p className="tiny-medium text-light-4">
                            @{promotedPost.username} · {promotedPost.time}
                          </p>
                        </div>
                      </div>
                      <div className="px-4 pt-3 pb-4">
                        <p className="small-regular text-light-2 mb-3">
                          {promotedPost.text}
                        </p>
                        <div className="rounded-2xl overflow-hidden border border-dark-4">
                          <img
                            src={promotedPost.imageUrl}
                            alt="promoted"
                            className="w-full max-h-[420px] object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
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
