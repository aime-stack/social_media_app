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
          <div className="flex gap-1 px-4 w-full rounded-lg bg-dark-4 items-center">
            <img
              src="/assets/icons/search.svg"
              width={20}
              height={20}
              alt="search"
            />
            <Input
              type="text"
              placeholder="Search"
              className="explore-search border-0 bg-dark-4 focus-visible:ring-0"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
          </div>
        </form>

        {/* Trending Hashtags */}
        <div className="flex flex-col gap-4">
          <h3 className="h3-bold text-light-1">Recent Updates</h3>
          {isLoadingHashtags ? (
            <Loader />
          ) : trendingHashtags && trendingHashtags.length > 0 ? (
            <ul className="flex flex-col gap-3">
              {trendingHashtags.map((item: { hashtag: string; count: number }, index: number) => (
                <li key={index}>
                  <Link
                    to={`/explore?search=${encodeURIComponent(item.hashtag)}`}
                    className="flex justify-between items-center hover:text-primary-500 transition-colors">
                    <span className="text-light-1">{item.hashtag}</span>
                    <span className="text-light-3 text-sm">{item.count} Posts</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-light-3 text-sm">No trending hashtags yet</p>
          )}
        </div>

        {/* Suggested Friends */}
        <div className="flex flex-col gap-4">
          <h3 className="h3-bold text-light-1">Suggested Friends</h3>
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
                      <p className="body-medium text-light-1">{suggestedUser.name}</p>
                      {suggestedUser.username && (
                        <p className="small-regular text-light-3">@{suggestedUser.username}</p>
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
            <p className="text-light-3 text-sm">No suggested users</p>
          )}
        </div>
      </div>
    </aside>
  );
};

export default RightSidebar;

