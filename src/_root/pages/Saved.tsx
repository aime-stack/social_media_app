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
    <div className="saved-container bg-pastel-light">
      <div className="w-full max-w-5xl mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">Saved Posts</h2>
        <p className="text-slate-600 text-sm">Your collection of saved content</p>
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
              className="rounded-card-lg border border-slate-200/60 bg-white overflow-hidden glass-shadow hover:shadow-lg transition-all"
            >
              <img
                src={item.preview}
                alt={item.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <p className="body-bold text-slate-900">{item.title}</p>
                <p className="text-slate-500 text-sm">{item.author}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default Saved;
