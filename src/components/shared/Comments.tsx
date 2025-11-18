import CommentsSection from "./CommentsSection";

type CommentsProps = {
  postId: string;
};

// Backwards-compatible wrapper that uses the new CommentsSection component
const Comments = ({ postId }: CommentsProps) => {
  return <CommentsSection postId={postId} />;
};

export default Comments;


