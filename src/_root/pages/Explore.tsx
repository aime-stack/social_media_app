import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { useSearchParams } from "react-router-dom";

import { Input } from "@/components/ui";
import useDebounce from "@/hooks/useDebounce";
import { GridPostList, Loader } from "@/components/shared";
import { useGetPosts, useSearchPosts } from "@/lib/react-query/queries";

export type SearchResultProps = {
  isSearchFetching: boolean;
  searchedPosts: any;
};

const SearchResults = ({ isSearchFetching, searchedPosts }: SearchResultProps) => {
  if (isSearchFetching) {
    return <Loader />;
  } else if (searchedPosts && searchedPosts.documents.length > 0) {
    return <GridPostList posts={searchedPosts.documents} />;
  } else {
    return (
      <p className="text-slate-500 mt-10 text-center w-full">No results found</p>
    );
  }
};

const Explore = () => {
  const { ref, inView } = useInView();
  const { data: posts, fetchNextPage, hasNextPage } = useGetPosts();
  const [searchParams] = useSearchParams();
  
  // Get search value from URL query params or state
  const initialSearch = searchParams.get("search") || "";
  const [searchValue, setSearchValue] = useState(initialSearch);
  const debouncedSearch = useDebounce(searchValue, 500);
  const { data: searchedPosts, isFetching: isSearchFetching } = useSearchPosts(debouncedSearch);

  // Update search value if URL param changes
  useEffect(() => {
    const urlSearch = searchParams.get("search");
    if (urlSearch && urlSearch !== searchValue) {
      setSearchValue(urlSearch);
    }
  }, [searchParams]);

  useEffect(() => {
    if (inView && !searchValue) {
      fetchNextPage();
    }
  }, [inView, searchValue]);

  if (!posts)
    return (
      <div className="flex-center w-full h-full">
        <Loader />
      </div>
    );

  const shouldShowSearchResults = searchValue !== "";
  const shouldShowPosts = !shouldShowSearchResults && 
    posts.pages.every((item) => item.documents.length === 0);

  return (
    <div className="explore-container bg-pastel-light">
      <div className="explore-inner_container">
        <div className="w-full max-w-5xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">Explore</h2>
          <div className="flex gap-2 px-4 w-full rounded-xl bg-white border border-slate-200 shadow-sm mb-8">
            <img
              src="/assets/icons/search.svg"
              width={20}
              height={20}
              alt="search"
              className="opacity-60"
            />
            <Input
              type="text"
              placeholder="Search for posts, people, tags..."
              className="explore-search border-0 bg-transparent focus-visible:ring-0 text-slate-700 placeholder:text-slate-400"
              value={searchValue}
              onChange={(e) => {
                const { value } = e.target;
                setSearchValue(value);
              }}
            />
          </div>
        </div>
      </div>

      <div className="flex-between w-full max-w-5xl mt-4 mb-7">
        <h3 className="text-xl font-bold text-slate-900">Popular Today</h3>

        <div className="flex-center gap-2 bg-white border border-slate-200 rounded-xl px-4 py-2 cursor-pointer hover:bg-slate-50 transition-colors">
          <p className="text-sm font-medium text-slate-700">All</p>
          <img
            src="/assets/icons/filter.svg"
            width={18}
            height={18}
            alt="filter"
            className="opacity-60"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-9 w-full max-w-5xl">
        {shouldShowSearchResults ? (
          <SearchResults
            isSearchFetching={isSearchFetching}
            searchedPosts={searchedPosts}
          />
        ) : shouldShowPosts ? (
          <p className="text-slate-500 mt-10 text-center w-full">End of posts</p>
        ) : (
          posts.pages.map((item, index) => (
            <GridPostList key={`page-${index}`} posts={item.documents} />
          ))
        )}
      </div>

      {hasNextPage && !searchValue && (
        <div ref={ref} className="mt-10">
          <Loader />
        </div>
      )}
    </div>
  );
};

export default Explore;
