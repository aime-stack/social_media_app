import { HomeFeedPost } from "@/hooks/useSocialData";

type HomeFeedCardProps = {
  post: HomeFeedPost;
};

const HomeFeedCard = ({ post }: HomeFeedCardProps) => {
  return (
    <article className="w-full rounded-card-lg bg-white border border-slate-200/60 overflow-hidden glass-shadow transition-all hover:shadow-lg hover:-translate-y-0.5 focus-soft">
      <header className="flex items-center justify-between gap-2 sm:gap-3 p-4 sm:p-5 pb-3 sm:pb-4">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
          <img
            src={post.avatarUrl || "/assets/icons/profile-placeholder.svg"}
            alt={post.author}
            className="h-10 w-10 sm:h-11 sm:w-11 rounded-full object-cover border-2 border-slate-100 flex-shrink-0"
          />
          <div className="min-w-0 flex-1">
            <p className="body-bold text-slate-900 truncate">{post.author}</p>
            <p className="text-xs sm:text-sm text-slate-500 flex items-center gap-1.5 truncate">
              <span>@{post.username}</span>
              <span>·</span>
              <span>{post.time}</span>
              {post.location && (
                <>
                  <span>·</span>
                  <span>{post.location}</span>
                </>
              )}
            </p>
          </div>
        </div>
        <button
          type="button"
          className="rounded-full border border-slate-300 px-3 sm:px-4 py-1 sm:py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition-colors focus-soft flex-shrink-0"
        >
          Follow
        </button>
      </header>

      {post.imageUrl && (
        <div className="relative w-full overflow-hidden">
          <img
            src={post.imageUrl}
            alt={post.text}
            className="w-full h-auto max-h-[500px] object-cover"
            loading="lazy"
          />

          {/* Playful overlay controls */}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between rounded-t-3xl bg-gradient-to-t from-black/60 via-black/40 to-transparent px-5 py-4 backdrop-blur-sm">
            <div className="flex items-center gap-5 text-sm text-white">
              <button className="flex items-center gap-2 hover:opacity-80 transition-opacity focus-soft rounded-lg px-2 py-1">
                <img
                  src="/assets/icons/like.svg"
                  alt="likes"
                  className="h-5 w-5 invert"
                />
                <span className="font-medium">{post.likes.toLocaleString()}</span>
              </button>
              <button className="flex items-center gap-2 hover:opacity-80 transition-opacity focus-soft rounded-lg px-2 py-1">
                <img
                  src="/assets/icons/chat.svg"
                  alt="comments"
                  className="h-5 w-5 invert"
                />
                <span className="font-medium">{post.comments}</span>
              </button>
              <button className="flex items-center gap-2 hover:opacity-80 transition-opacity focus-soft rounded-lg px-2 py-1">
                <img
                  src="/assets/icons/save.svg"
                  alt="saves"
                  className="h-5 w-5 invert"
                />
                <span className="font-medium">{Math.max(12, Math.round(post.likes / 4))}</span>
              </button>
            </div>
            <button className="rounded-full bg-white/95 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-slate-900 hover:bg-white transition-colors focus-soft shadow-sm">
              Share
            </button>
          </div>
        </div>
      )}

      <div className="p-4 sm:p-5 pt-3 sm:pt-4">
        <p className="text-sm sm:text-base text-slate-800 whitespace-pre-wrap leading-relaxed">{post.text}</p>

        {post.tags && post.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <li
                key={`${post.id}-${tag}`}
                className="rounded-full bg-gradient-to-r from-purple-100 to-pink-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-purple-700 border border-purple-200/50"
              >
                #{tag}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
};

export default HomeFeedCard;


