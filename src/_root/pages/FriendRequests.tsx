import { Button } from "@/components/ui";
import { useFriendRequests } from "@/hooks/useSocialData";

const FriendRequests = () => {
  const { requests, respond } = useFriendRequests();

  return (
    <div className="flex flex-1">
      <div className="common-container">
        <div className="max-w-4xl w-full flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="h3-bold">Friend Requests</p>
              <p className="text-light-4 text-sm">
                Connect with creators who want to collaborate with you.
              </p>
            </div>
            <span className="text-sm text-light-4">
              {requests.length} pending
            </span>
          </div>

          {requests.length === 0 ? (
            <div className="bg-dark-2 border border-dark-4 rounded-2xl p-6 text-center text-light-4">
              You have no pending requests.
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {requests.map((request) => (
                <li
                  key={request.id}
                  className="bg-dark-2 border border-dark-4 rounded-2xl p-4 flex flex-col gap-3 md:flex-row md:items-center"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <img
                      src={
                        request.avatarUrl ||
                        "/assets/icons/profile-placeholder.svg"
                      }
                      alt={request.name}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                    <div className="flex flex-col">
                      <p className="body-bold text-light-1">{request.name}</p>
                      <p className="tiny-medium text-light-4">
                        @{request.username} • {request.mutualFriends} mutual
                      </p>
                      <p className="text-light-3 text-sm">{request.note}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button
                      type="button"
                      className="shad-button_primary flex-1"
                      onClick={() => respond(request.id, "accept")}
                    >
                      Accept
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      className="shad-button_dark_4 flex-1"
                      onClick={() => respond(request.id, "ignore")}
                    >
                      Ignore
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default FriendRequests;

