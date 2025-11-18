import { Models } from "appwrite";
import { Button, Textarea } from "@/components/ui";
import { multiFormatDateString } from "@/lib/utils";

type CommentCardProps = {
  comment: Models.Document;
  isOwner: boolean;
  isEditing: boolean;
  editingText: string;
  isUpdating: boolean;
  isDeleting: boolean;
  onStartEdit: () => void;
  onChangeEdit: (value: string) => void;
  onSaveEdit: () => void;
  onCancelEdit: () => void;
  onDelete: () => void;
};

const CommentCard = ({
  comment,
  isOwner,
  isEditing,
  editingText,
  isUpdating,
  isDeleting,
  onStartEdit,
  onChangeEdit,
  onSaveEdit,
  onCancelEdit,
  onDelete,
}: CommentCardProps) => {
  return (
    <li className="flex items-start gap-3 bg-dark-3 rounded-xl p-3">
      <img
        src={
          comment.user?.imageUrl || "/assets/icons/profile-placeholder.svg"
        }
        alt={comment.user?.name || "user"}
        className="w-8 h-8 rounded-full object-cover"
      />

      <div className="flex-1">
        <div className="flex justify-between items-start gap-2">
          <div>
            <p className="small-semibold text-light-1">
              {comment.user?.name || "User"}
            </p>
            <p className="text-xs text-light-4">
              {multiFormatDateString(comment.$createdAt)}
            </p>
          </div>

          {isOwner && (
            <div className="flex items-center gap-2">
              {isEditing ? (
                <>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={onSaveEdit}
                    disabled={isUpdating || !editingText.trim()}
                    className="h-7 px-3 text-xs"
                  >
                    Save
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={onCancelEdit}
                    className="h-7 px-3 text-xs"
                  >
                    Cancel
                  </Button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={onStartEdit}
                    className="p-1 hover:opacity-80 transition"
                  >
                    <img
                      src="/assets/icons/edit.svg"
                      alt="edit"
                      width={16}
                      height={16}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={onDelete}
                    disabled={isDeleting}
                    className="p-1 hover:opacity-80 transition"
                  >
                    <img
                      src="/assets/icons/delete.svg"
                      alt="delete"
                      width={16}
                      height={16}
                    />
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        <div className="mt-2">
          {isEditing ? (
            <Textarea
              value={editingText}
              onChange={(e) => onChangeEdit(e.target.value)}
              className="bg-dark-2 border border-dark-4 resize-none min-h-[60px]"
            />
          ) : (
            <p className="small-regular text-light-2 whitespace-pre-wrap">
              {comment.text}
            </p>
          )}
        </div>
      </div>
    </li>
  );
};

export default CommentCard;


