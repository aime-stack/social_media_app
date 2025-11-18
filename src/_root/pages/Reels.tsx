import { useReelsFeed } from "@/hooks/useSocialData";

const Reels = () => {
  const { reels } = useReelsFeed();

  return (
    <div className="flex flex-1">
      <div className="common-container">
        <div className="max-w-5xl w-full flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="h3-bold">Watch</p>
              <p className="text-light-4 text-sm">
                Short-form stories from creators you follow.
              </p>
            </div>
            <button className="text-sm text-primary-400 font-semibold">
              Upload Reel
            </button>
          </div>

          <div className="grid gap-5 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
            {reels.map((reel) => (
              <article
                key={reel.id}
                className="rounded-3xl border border-dark-4 bg-dark-2 overflow-hidden flex flex-col"
              >
                <div className="relative">
                  <img
                    src={reel.coverUrl}
                    alt={reel.title}
                    className="w-full h-72 object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-black/50 text-white text-xs px-2 py-1 rounded-full">
                    {reel.views} views
                  </div>
                </div>
                <div className="p-4 flex flex-col gap-2">
                  <p className="body-bold text-light-1">{reel.title}</p>
                  <p className="text-light-4 text-sm">{reel.creator}</p>
                  <p className="text-light-3 text-sm">
                    ❤️ {reel.likes.toLocaleString()} likes
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reels;

