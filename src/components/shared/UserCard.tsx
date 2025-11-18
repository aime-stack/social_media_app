import { Models } from "appwrite";
import { Link } from "react-router-dom";

import { Button } from "../ui/button";

type UserCardProps = {
  user: Models.Document;
};

const UserCard = ({ user }: UserCardProps) => {
  return (
    <Link to={`/profile/${user.$id}`} className="user-card bg-white border-slate-200/60 rounded-card-lg glass-shadow hover:shadow-lg transition-all">
      <img
        src={user.imageUrl || "/assets/icons/profile-placeholder.svg"}
        alt="creator"
        className="rounded-full w-14 h-14 border-2 border-slate-100"
      />

      <div className="flex-center flex-col gap-1">
        <p className="base-medium text-slate-900 text-center line-clamp-1 font-semibold">
          {user.name}
        </p>
        <p className="small-regular text-slate-500 text-center line-clamp-1">
          @{user.username}
        </p>
      </div>

      <Button 
        type="button" 
        size="sm" 
        className="rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white px-5 hover:shadow-lg transition-all"
      >
        Follow
      </Button>
    </Link>
  );
};

export default UserCard;
