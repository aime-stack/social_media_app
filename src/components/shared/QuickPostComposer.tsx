import { useState, useMemo, ChangeEvent, FormEvent } from "react";

import { Button, Input, Textarea } from "@/components/ui";
import Loader from "./Loader";
import { useCreatePost } from "@/lib/react-query/queries";
import { useUserContext } from "@/context/AuthContext";
import { useToast } from "@/components/ui/use-toast";

const QuickPostComposer = () => {
  const { user } = useUserContext();
  const { toast } = useToast();
  const { mutateAsync: createPost, isLoading } = useCreatePost();

  const [caption, setCaption] = useState("");
  const [location, setLocation] = useState("");
  const [media, setMedia] = useState<File[]>([]);
  const [previewUrl, setPreviewUrl] = useState("");

  const isVideo = useMemo(
    () => (media[0]?.type || "").startsWith("video"),
    [media]
  );

  const handleMediaChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const selectedFile = files[0];
    setMedia([selectedFile]);
    setPreviewUrl(URL.createObjectURL(selectedFile));
  };

  const resetForm = () => {
    setCaption("");
    setLocation("");
    setMedia([]);
    setPreviewUrl("");
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!user?.id) {
      toast({ title: "Please sign in to create a post." });
      return;
    }

    if (!caption.trim()) {
      toast({ title: "Caption is required.", variant: "destructive" });
      return;
    }

    if (media.length === 0) {
      toast({
        title: "Please add an image or video.",
        variant: "destructive",
      });
      return;
    }

    try {
      await createPost({
        caption: caption.trim(),
        location: location.trim(),
        tags: "",
        file: media,
        userId: user.id,
      });

      toast({ title: "Post created successfully!" });
      resetForm();
    } catch (error: any) {
      toast({
        title: "Failed to create post",
        description: error?.message || "Please try again.",
        variant: "destructive",
      });
    }
  };

  if (!user?.id) {
    return null;
  }

  return (
    <div className="bg-dark-2 rounded-2xl p-5 w-full border border-dark-4">
      <div className="flex items-center gap-3 mb-4">
        <img
          src={user?.imageUrl || "/assets/icons/profile-placeholder.svg"}
          alt={user?.name || "user"}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <p className="body-bold text-light-1">{user?.name}</p>
          <p className="text-xs text-light-4">Share what&apos;s happening</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Textarea
          placeholder="What's on your mind?"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          className="bg-dark-3 border border-dark-4 min-h-[90px] resize-none"
        />

        {previewUrl && (
          <div className="relative rounded-xl overflow-hidden border border-dark-4">
            {isVideo ? (
              <video
                controls
                className="w-full h-64 object-cover bg-black"
                src={previewUrl}
              />
            ) : (
              <img
                src={previewUrl}
                alt="preview"
                className="w-full h-64 object-cover"
              />
            )}

            <button
              type="button"
              className="absolute top-2 right-2 bg-dark-4/80 text-white rounded-full p-1 hover:bg-dark-4 transition"
              onClick={() => {
                setMedia([]);
                setPreviewUrl("");
              }}
            >
              <img src="/assets/icons/close.svg" alt="clear media" width={16} />
            </button>
          </div>
        )}

        <div className="flex flex-col gap-2">
          <label className="text-xs text-light-3 uppercase tracking-wide">
            Add image or video
          </label>
          <Input
            type="file"
            accept="image/*,video/*"
            onChange={handleMediaChange}
            className="shad-input cursor-pointer"
          />
        </div>

        <Input
          type="text"
          placeholder="Add location (optional)"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="shad-input"
        />

        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            className="shad-button_dark_4"
            onClick={resetForm}
            disabled={isLoading}
          >
            Clear
          </Button>
          <Button
            type="submit"
            className="shad-button_primary min-w-[120px]"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <Loader />
                Posting...
              </div>
            ) : (
              "Post"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default QuickPostComposer;


