import { Models } from "appwrite";

import { GridPostList, Loader } from "@/components/shared";
import { useGetCurrentUser } from "@/lib/react-query/queries";
import { SAVED_CONTENT_DATA } from "@/constants/dummyData";

const Saved = () => {
  const { data: currentUser, isLoading } = useGetCurrentUser();

  // Debug: Log current user to help identify issues
  if (currentUser && !currentUser.save) {
    console.warn("Current user found but 'save' relationship is missing. Check Appwrite relationship setup.");
  }

  // Safely get saved posts with fallback
  const savePosts = currentUser?.save && Array.isArray(currentUser.save)
    ? currentUser.save
        .filter((savePost: Models.Document) => savePost?.post) // Filter out any undefined posts
        .map((savePost: Models.Document) => ({
          ...savePost.post,
          creator: {
            imageUrl: currentUser.imageUrl,
          },
        }))
        .reverse()
    : [];

  return (
    <div className="saved-container">
      <div className="flex gap-2 w-full max-w-5xl">
        <img
          src="/assets/icons/save.svg"
          width={36}
          height={36}
          alt="edit"
          className="invert-white"
        />
        <h2 className="h3-bold md:h2-bold text-left w-full">Saved Posts</h2>
      </div>

      {isLoading ? (
        <Loader />
      ) : savePosts.length > 0 ? (
        <ul className="w-full flex justify-center max-w-5xl gap-9">
          <GridPostList posts={savePosts} showStats={false} />
        </ul>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-5xl">
          {SAVED_CONTENT_DATA.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-dark-4 bg-dark-2 overflow-hidden"
            >
              <img
                src={item.preview}
                alt={item.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <p className="body-bold text-light-1">{item.title}</p>
                <p className="text-light-4 text-sm">{item.author}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default Saved;
