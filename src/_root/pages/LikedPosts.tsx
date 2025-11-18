import { GridPostList, Loader } from "@/components/shared";
import { useGetCurrentUser, useGetLikedPosts } from "@/lib/react-query/queries";
import { LIKED_CONTENT_DATA } from "@/constants/dummyData";

const LikedPosts = () => {
  const { data: currentUser } = useGetCurrentUser();
  const { data: likedPosts, isLoading } = useGetLikedPosts(currentUser?.$id);

  if (!currentUser || isLoading)
    return (
      <div className="flex-center w-full h-full">
        <Loader />
      </div>
    );

  // Safely handle undefined or empty liked posts
  const posts = likedPosts?.documents || [];
  
  return (
    <>
      {posts.length === 0 ? (
        <div className="grid grid-cols-1 gap-4 w-full">
          {LIKED_CONTENT_DATA.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-dark-4 bg-dark-2 overflow-hidden flex items-center gap-4 p-4"
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-24 h-24 object-cover rounded-xl"
              />
              <div className="flex flex-col">
                <p className="body-bold text-light-1">{item.title}</p>
                <p className="text-light-4 text-sm">{item.author}</p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <GridPostList posts={posts} showStats={false} />
      )}
    </>
  );
};

export default LikedPosts;
