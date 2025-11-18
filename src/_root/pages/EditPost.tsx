import { useParams } from "react-router-dom";

import { Loader } from "@/components/shared";
import PostForm from "@/components/forms/PostForm";
import { useGetPostById } from "@/lib/react-query/queries";

const EditPost = () => {
  const { id } = useParams();
  const { data: post, isLoading } = useGetPostById(id);

  if (isLoading)
    return (
      <div className="flex-center w-full h-full">
        <Loader />
      </div>
    );

  return (
    <div className="flex flex-1 bg-pastel-light">
      <div className="common-container">
        <div className="max-w-2xl w-full">
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
              Edit Post
            </h2>
            <p className="text-slate-600 text-sm">
              Update your post content and details
            </p>
          </div>

          <div className="rounded-card-lg bg-white border border-slate-200/60 glass-shadow p-6 sm:p-8">
            {isLoading ? <Loader /> : <PostForm action="Update" post={post} />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditPost;
