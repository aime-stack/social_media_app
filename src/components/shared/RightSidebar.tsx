import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useGetUsers, useGetTrendingHashtags } from "@/lib/react-query/queries";
import { Loader } from "@/components/shared";
import { useUserContext } from "@/context/AuthContext";

const RightSidebar = () => {
  const navigate = useNavigate();
  const { user } = useUserContext();
  const [searchValue, setSearchValue] = useState("");
  const { data: suggestedUsers, isLoading: isLoadingUsers } = useGetUsers(5);
  const { data: trendingHashtags, isLoading: isLoadingHashtags } = useGetTrendingHashtags();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate(`/explore?search=${encodeURIComponent(searchValue.trim())}`);
    }
  };

  // Filter out current user from suggested users
  const filteredUsers = suggestedUsers?.documents.filter(
    (suggestedUser) => suggestedUser.$id !== user.id
  ) || [];

  return (
    <aside className="rightsidebar">
      <div className="flex flex-col gap-6">
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex gap-1 w-full">
          <div className="flex gap-1 px-4 w-full rounded-lg bg-slate-100 border border-slate-200 items-center">
            <img
              src="/assets/icons/search.svg"
              width={20}
              height={20}
              alt="search"
              className="opacity-60"
            />
            <Input
              type="text"
              placeholder="Search for friends, groups, pages"
              className="explore-search border-0 bg-transparent focus-visible:ring-0 text-slate-700 placeholder:text-slate-400"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
          </div>
        </form>

        {/* Trending Hashtags */}
        <div className="flex flex-col gap-4">
          <h3 className="h3-bold text-slate-900">Recent Updates</h3>
          {isLoadingHashtags ? (
            <Loader />
          ) : trendingHashtags && trendingHashtags.length > 0 ? (
            <ul className="flex flex-col gap-3">
              {trendingHashtags.map((item: { hashtag: string; count: number }, index: number) => (
                <li key={index}>
                  <Link
                    to={`/explore?search=${encodeURIComponent(item.hashtag)}`}
                    className="flex justify-between items-center hover:text-primary-500 transition-colors">
                    <span className="text-slate-900">{item.hashtag}</span>
                    <span className="text-slate-500 text-sm">{item.count} Posts</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-500 text-sm">No trending hashtags yet</p>
          )}
        </div>

        {/* Suggested Friends */}
        <div className="flex flex-col gap-4">
          <h3 className="h3-bold text-slate-900">Suggested Friends</h3>
          {isLoadingUsers ? (
            <Loader />
          ) : filteredUsers.length > 0 ? (
            <ul className="flex flex-col gap-4">
              {filteredUsers.slice(0, 3).map((suggestedUser) => (
                <li key={suggestedUser.$id} className="flex items-center justify-between">
                  <Link
                    to={`/profile/${suggestedUser.$id}`}
                    className="flex items-center gap-3 flex-1">
                    <img
                      src={
                        suggestedUser.imageUrl ||
                        "/assets/icons/profile-placeholder.svg"
                      }
                      alt={suggestedUser.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div className="flex flex-col">
                      <p className="body-medium text-slate-900">{suggestedUser.name}</p>
                      {suggestedUser.username && (
                        <p className="small-regular text-slate-500">@{suggestedUser.username}</p>
                      )}
                    </div>
                  </Link>
                  <Button
                    type="button"
                    className="shad-button_primary px-5 py-2 text-sm"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/profile/${suggestedUser.$id}`);
                    }}>
                    Add
                  </Button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-500 text-sm">No suggested users</p>
          )}
        </div>
      </div>
    </aside>
  );
};

export default RightSidebar;

