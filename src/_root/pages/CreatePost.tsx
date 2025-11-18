import PostForm from "@/components/forms/PostForm";
import { useUserContext } from "@/context/AuthContext";

const CreatePost = () => {
  const { user } = useUserContext();

  return (
    <div className="flex flex-1 bg-pastel-light">
      <div className="common-container">
        <div className="max-w-2xl w-full">
          {/* Header */}
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
              Create New Post
            </h2>
            <p className="text-slate-600 text-sm">
              Share your thoughts and moments with the community
            </p>
          </div>

          {/* Post Form Card */}
          <div className="rounded-card-lg bg-white border border-slate-200/60 glass-shadow p-6 sm:p-8">
            <PostForm action="Create" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
