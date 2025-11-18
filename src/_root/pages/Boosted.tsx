import { useState } from "react";
import { useUserContext } from "@/context/AuthContext";
import {
  useGetBoostedPosts,
  useGetUserAds,
  useUpdateAdStatus,
  useBoostPost,
  useCreateAd,
} from "@/lib/react-query/queries";
import { GridPostList } from "@/components/shared";
import { Button, Input, Textarea } from "@/components/ui";
import { multiFormatDateString } from "@/lib/utils";
import { useToast } from "@/components/ui/use-toast";

const Boosted = () => {
  const { user } = useUserContext();
  const { toast } = useToast();
  const { data: boostedPosts, isLoading: isBoostedLoading } =
    useGetBoostedPosts();
  const {
    data: userAds,
    isLoading: isAdsLoading,
  } = useGetUserAds(user?.id || "");
  const { mutate: updateAdStatus, isLoading: isUpdatingStatus } =
    useUpdateAdStatus();
  const { mutateAsync: boostPost, isLoading: isBoosting } = useBoostPost();
  const { mutateAsync: createAd, isLoading: isCreatingAd } = useCreateAd();

  const [boostPostId, setBoostPostId] = useState("");
  const [boostBudget, setBoostBudget] = useState("10");
  const [boostDuration, setBoostDuration] = useState("7");

  const [productName, setProductName] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [productPrice, setProductPrice] = useState("29");
  const [productImageUrl, setProductImageUrl] = useState("");
  const [productLink, setProductLink] = useState("");
  const [productBudget, setProductBudget] = useState("50");
  const [productDuration, setProductDuration] = useState("14");
  const [targetAudience, setTargetAudience] = useState("");

  const handleStatusChange = (adId: string, status: string) => {
    if (!["active", "paused", "completed", "pending"].includes(status)) return;
    updateAdStatus({ adId, status: status as any, userId: user?.id });
  };

  const handleBoostSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id || !boostPostId.trim()) return;

    const budgetCents = Math.max(0, Math.round(Number(boostBudget || 0) * 100));
    const durationDays = Math.max(1, Number(boostDuration || 1));

    try {
      await boostPost({
        postId: boostPostId.trim(),
        userId: user.id,
        budget: budgetCents,
        duration: durationDays,
      });
      toast({ title: "Post boosted successfully!" });
      setBoostPostId("");
    } catch (error: any) {
      toast({
        title: "Failed to boost post",
        description: error?.message || "Please check the post ID and try again.",
        variant: "destructive",
      });
    }
  };

  const handleCreateProductAd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id || !productName.trim()) return;

    const budgetCents = Math.max(
      0,
      Math.round(Number(productBudget || 0) * 100)
    );
    const priceCents = Math.max(
      0,
      Math.round(Number(productPrice || 0) * 100)
    );
    const durationDays = Math.max(1, Number(productDuration || 1));

    try {
      const now = new Date();
      const endDate = new Date(now);
      endDate.setDate(endDate.getDate() + durationDays);

      await createAd({
        userId: user.id,
        type: "product",
        budget: budgetCents,
        duration: durationDays,
        startDate: now.toISOString(),
        endDate: endDate.toISOString(),
        productName: productName.trim(),
        productDescription: productDescription.trim(),
        productPrice: priceCents,
        productImageUrl: productImageUrl.trim() || undefined,
        productLink: productLink.trim() || undefined,
        targetAudience: targetAudience.trim() || undefined,
      });

      toast({ title: "Product ad created!" });
      setProductName("");
      setProductDescription("");
      setProductPrice("29");
      setProductImageUrl("");
      setProductLink("");
      setProductBudget("50");
      setProductDuration("14");
      setTargetAudience("");
    } catch (error: any) {
      toast({
        title: "Failed to create ad",
        description: error?.message || "Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="flex flex-1">
      <div className="common-container">
        <div className="max-w-5xl flex-start gap-3 justify-start w-full">
          <img
            src="/assets/icons/posts.svg"
            width={36}
            height={36}
            alt="boosted"
            className="invert-white"
          />
          <div>
            <h2 className="h3-bold md:h2-bold text-left w-full">
              Ads & Boosted Posts
            </h2>
            <p className="text-light-3 text-sm mt-1">
              Manage your ads and see which posts are currently boosted.
            </p>
          </div>
        </div>

        {/* Boost post form */}
        <section className="w-full max-w-5xl mt-8 grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div>
            <h3 className="body-bold mb-3">Boost a Post</h3>
            <p className="text-light-4 text-sm mb-4">
              Paste a post ID, set a budget and duration, and we&apos;ll create a
              simple promotion.
            </p>
            <form
              onSubmit={handleBoostSubmit}
              className="bg-dark-2 border border-dark-4 rounded-2xl p-4 flex flex-col gap-3"
            >
              <Input
                type="text"
                placeholder="Post ID (from URL)"
                value={boostPostId}
                onChange={(e) => setBoostPostId(e.target.value)}
                className="shad-input"
              />
              <div className="grid grid-cols-2 gap-3">
                <Input
                  type="number"
                  min={1}
                  placeholder="Budget ($)"
                  value={boostBudget}
                  onChange={(e) => setBoostBudget(e.target.value)}
                  className="shad-input"
                />
                <Input
                  type="number"
                  min={1}
                  placeholder="Days"
                  value={boostDuration}
                  onChange={(e) => setBoostDuration(e.target.value)}
                  className="shad-input"
                />
              </div>
              <Button
                type="submit"
                className="shad-button_primary mt-2"
                disabled={isBoosting}
              >
                {isBoosting ? "Boosting..." : "Boost post"}
              </Button>
            </form>
          </div>

          {/* Boosted posts */}
          <div>
            <h3 className="body-bold mb-4">Boosted Posts</h3>
            {isBoostedLoading ? (
              <p className="text-light-4 text-sm">Loading boosted posts...</p>
            ) : !boostedPosts || boostedPosts.documents.length === 0 ? (
              <p className="text-light-4 text-sm">
                You don&apos;t have any boosted posts yet. Boost a post to
                increase its reach.
              </p>
            ) : (
              <GridPostList posts={boostedPosts.documents} />
            )}
          </div>
        </section>

        {/* User ads */}
        <section className="w-full max-w-5xl mt-10">
          <h3 className="body-bold mb-4">Your Ads</h3>
          {isAdsLoading ? (
            <p className="text-light-4 text-sm">Loading your ads...</p>
          ) : !userAds || userAds.documents.length === 0 ? (
            <p className="text-light-4 text-sm">
              You don&apos;t have any ads yet. Boost a post or create a new ad
              to get started.
            </p>
          ) : (
            <div className="flex flex-col gap-4">
              {userAds.documents.map((ad: any) => (
                <div
                  key={ad.$id}
                  className="bg-dark-3 rounded-xl p-4 flex flex-col gap-2"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <p className="small-semibold text-light-1">
                        {ad.type === "post"
                          ? "Post Promotion"
                          : ad.productName || "Product Ad"}
                      </p>
                      <p className="text-xs text-light-4">
                        Status:{" "}
                        <span className="capitalize font-medium">
                          {ad.status}
                        </span>
                        {" • "}Budget: ${(ad.budget / 100).toFixed(2)} • Spent: $
                        {(ad.spent / 100).toFixed(2)}
                      </p>
                      <p className="text-xs text-light-4 mt-1">
                        {multiFormatDateString(ad.startDate)} -{" "}
                        {multiFormatDateString(ad.endDate)}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 justify-end">
                      {["active", "paused", "completed", "pending"].map(
                        (status) => (
                          <Button
                            key={status}
                            type="button"
                            size="sm"
                            variant={
                              ad.status === status ? "default" : "outline"
                            }
                            disabled={isUpdatingStatus}
                            onClick={() => handleStatusChange(ad.$id, status)}
                            className="h-7 px-3 text-xs capitalize"
                          >
                            {status}
                          </Button>
                        )
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-light-4">
                    Impressions: {ad.impressions ?? 0} • Clicks:{" "}
                    {ad.clicks ?? 0}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Product ad form */}
        <section className="w-full max-w-5xl mt-10">
          <h3 className="body-bold mb-4">Create Product Ad</h3>
          <form
            onSubmit={handleCreateProductAd}
            className="bg-dark-2 border border-dark-4 rounded-2xl p-5 flex flex-col gap-4"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label className="tiny-medium text-light-4 uppercase tracking-wide">
                  Product name
                </label>
                <Input
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="shad-input"
                  placeholder="SocialWave Studio Pack"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="tiny-medium text-light-4 uppercase tracking-wide">
                  Price ($)
                </label>
                <Input
                  type="number"
                  min={0}
                  value={productPrice}
                  onChange={(e) => setProductPrice(e.target.value)}
                  className="shad-input"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="tiny-medium text-light-4 uppercase tracking-wide">
                Description
              </label>
              <Textarea
                value={productDescription}
                onChange={(e) => setProductDescription(e.target.value)}
                className="shad-textarea"
                placeholder="Tell people why this product matters."
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label className="tiny-medium text-light-4 uppercase tracking-wide">
                  Image URL
                </label>
                <Input
                  type="text"
                  value={productImageUrl}
                  onChange={(e) => setProductImageUrl(e.target.value)}
                  className="shad-input"
                  placeholder="https://..."
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="tiny-medium text-light-4 uppercase tracking-wide">
                  Product link
                </label>
                <Input
                  type="text"
                  value={productLink}
                  onChange={(e) => setProductLink(e.target.value)}
                  className="shad-input"
                  placeholder="https://yourstore.com/product"
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="flex flex-col gap-2">
                <label className="tiny-medium text-light-4 uppercase tracking-wide">
                  Budget ($)
                </label>
                <Input
                  type="number"
                  min={0}
                  value={productBudget}
                  onChange={(e) => setProductBudget(e.target.value)}
                  className="shad-input"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="tiny-medium text-light-4 uppercase tracking-wide">
                  Duration (days)
                </label>
                <Input
                  type="number"
                  min={1}
                  value={productDuration}
                  onChange={(e) => setProductDuration(e.target.value)}
                  className="shad-input"
                />
              </div>
              <div className="flex flex-col gap-2 md:col-span-1 md:col-start-auto">
                <label className="tiny-medium text-light-4 uppercase tracking-wide">
                  Audience (optional)
                </label>
                <Input
                  type="text"
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  className="shad-input"
                  placeholder='e.g. { "country": "Rwanda" }'
                />
              </div>
            </div>

            <Button
              type="submit"
              className="shad-button_primary mt-2 self-end"
              disabled={isCreatingAd}
            >
              {isCreatingAd ? "Creating ad..." : "Create product ad"}
            </Button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default Boosted;

