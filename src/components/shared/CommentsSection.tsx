import { FormEvent, useState } from "react";
import { Models } from "appwrite";

import { useUserContext } from "@/context/AuthContext";
import {
  useCreateComment,
  useDeleteComment,
  useGetPostComments,
  useUpdateComment,
} from "@/lib/react-query/queries";
import CommentForm from "./CommentForm";
import CommentCard from "./CommentCard";

type CommentsSectionProps = {
  postId: string;
};

const CommentsSection = ({ postId }: CommentsSectionProps) => {
  const { user } = useUserContext();
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState("");

  const { data, isLoading } = useGetPostComments(postId);
  const { mutateAsync: createComment, isLoading: isCreating } =
    useCreateComment();
  const { mutateAsync: updateComment, isLoading: isUpdating } =
    useUpdateComment();
  const { mutateAsync: deleteComment, isLoading: isDeleting } =
    useDeleteComment();

  const comments = (data?.documents || []) as Models.Document[];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim() || !user?.id) return;

    await createComment({
      postId,
      userId: user.id,
      text: text.trim(),
    });

    setText("");
  };

  const handleStartEdit = (comment: Models.Document) => {
    setEditingId(comment.$id);
    setEditingText(comment.text || "");
  };

  const handleSaveEdit = async () => {
    if (!editingId || !editingText.trim()) return;

    await updateComment({
      commentId: editingId,
      text: editingText.trim(),
    });

    setEditingId(null);
    setEditingText("");
  };

  const handleDelete = async (comment: Models.Document) => {
    await deleteComment({
      commentId: comment.$id,
      postId,
    });
  };

  return (
    <div className="mt-8 w-full">
      <h3 className="body-bold mb-4">Comments</h3>

      <CommentForm
        value={text}
        onChange={setText}
        onSubmit={handleSubmit}
        disabled={!user?.id || isCreating}
        isSubmitting={isCreating}
        placeholder={
          user?.id ? "Add a comment..." : "Sign in to add a comment"
        }
      />

      {isLoading ? (
        <p className="text-light-4 text-sm">Loading comments...</p>
      ) : comments.length === 0 ? (
        <p className="text-light-4 text-sm">No comments yet. Be the first!</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {comments.map((comment) => {
            const isOwner = user?.id && comment.userId === user.id;
            const isEditing = editingId === comment.$id;

            return (
              <CommentCard
                key={comment.$id}
                comment={comment}
                isOwner={!!isOwner}
                isEditing={isEditing}
                editingText={editingText}
                isUpdating={isUpdating}
                isDeleting={isDeleting}
                onStartEdit={() => handleStartEdit(comment)}
                onChangeEdit={setEditingText}
                onSaveEdit={handleSaveEdit}
                onCancelEdit={() => {
                  setEditingId(null);
                  setEditingText("");
                }}
                onDelete={() => handleDelete(comment)}
              />
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default CommentsSection;


