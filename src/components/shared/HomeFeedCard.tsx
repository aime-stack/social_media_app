import { HomeFeedPost } from "@/hooks/useSocialData";

type HomeFeedCardProps = {
  post: HomeFeedPost;
};

const HomeFeedCard = ({ post }: HomeFeedCardProps) => {
  return (
    <article className="w-full bg-dark-2 border border-dark-4 rounded-3xl p-5 flex flex-col gap-4 shadow-sm">
      <header className="flex items-center gap-3">
        <img
          src={post.avatarUrl || "/assets/icons/profile-placeholder.svg"}
          alt={post.author}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="flex flex-col">
          <p className="body-bold text-light-1">{post.author}</p>
          <div className="flex items-center gap-2 text-light-4 text-sm">
            <span>@{post.username}</span>•<span>{post.time}</span>
            {post.location && (
              <>
                •<span>{post.location}</span>
              </>
            )}
          </div>
        </div>
      </header>

      <p className="small-regular text-light-2 whitespace-pre-wrap">{post.text}</p>

      {post.imageUrl && (
        <div className="rounded-2xl overflow-hidden border border-dark-4">
          <img
            src={post.imageUrl}
            alt={post.text}
            className="w-full object-cover max-h-[460px]"
            loading="lazy"
          />
        </div>
      )}

      {post.tags && post.tags.length > 0 && (
        <ul className="flex gap-2 flex-wrap text-primary-400 text-xs font-semibold uppercase tracking-wide">
          {post.tags.map((tag) => (
            <li
              key={`${post.id}-${tag}`}
              className="px-3 py-1 rounded-full bg-primary-500/10 text-primary-200"
            >
              #{tag}
            </li>
          ))}
        </ul>
      )}

      <footer className="flex items-center justify-between text-light-4 text-sm">
        <div className="flex items-center gap-2">
          <img src="/assets/icons/like.svg" alt="likes" className="w-4 h-4" />
          <span>{post.likes.toLocaleString()} likes</span>
        </div>
        <div className="flex items-center gap-2">
          <img src="/assets/icons/chat.svg" alt="comments" className="w-4 h-4" />
          <span>{post.comments} comments</span>
        </div>
      </footer>
    </article>
  );
};

export default HomeFeedCard;


