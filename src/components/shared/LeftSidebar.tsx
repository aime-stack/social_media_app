import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";

import { INavLink } from "@/types";
import {
  mainNavigationLinks,
  contentLinks,
  socialLinks,
  personalLinks,
} from "@/constants";
import { Loader } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { useSignOutAccount } from "@/lib/react-query/queries";
import { useUserContext, INITIAL_USER } from "@/context/AuthContext";

type SidebarLink = {
  imgURL: string;
  route: string;
  label: string;
  badge?: number | null;
};

const LeftSidebar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { user, setUser, setIsAuthenticated, isLoading } = useUserContext();

  const { mutate: signOut } = useSignOutAccount();

  const handleSignOut = async (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.preventDefault();
    signOut();
    setIsAuthenticated(false);
    setUser(INITIAL_USER);
    navigate("/sign-in");
  };

  const renderLink = (link: SidebarLink) => {
    const isActive = pathname === link.route;

    return (
      <li
        key={link.label}
        className={`leftsidebar-link group ${
          isActive ? "bg-white/20" : "hover:bg-white/10"
        }`}>
        <NavLink
          to={link.route}
          className="flex gap-3 sm:gap-4 items-center p-3 sm:p-4 relative rounded-lg transition-colors">
          <img
            src={link.imgURL}
            alt={link.label}
            className={`${isActive ? "brightness-0 invert" : "brightness-0 invert opacity-80 group-hover:opacity-100"}`}
            width={20}
            height={20}
          />
          <span className={`flex-1 text-sm sm:text-base ${isActive ? "text-white font-semibold" : "text-white/90"}`}>{link.label}</span>
          {link.badge && link.badge > 0 && (
            <span className="bg-red-500 text-white text-xs font-bold rounded-full min-w-[20px] h-5 flex items-center justify-center px-1.5">
              {link.badge}
            </span>
          )}
        </NavLink>
      </li>
    );
  };


  return (
    <nav className="leftsidebar">
      <div className="flex flex-col gap-6 sm:gap-8">
        <Link to="/" className="flex gap-2 sm:gap-3 items-center">
          <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-2xl border-2 border-white/30 bg-white/10 text-xs uppercase tracking-widest text-white flex items-center justify-center font-bold">
            S
          </div>
          <span className="text-white text-sm sm:text-base font-semibold uppercase tracking-[0.2em]">
            SocialWave
          </span>
        </Link>

        {isLoading || !user.email ? (
          <div className="h-14">
            <Loader />
          </div>
        ) : (
          <Link to={`/profile/${user.id}`} className="flex gap-2 sm:gap-3 items-center">
            <img
              src={user.imageUrl || "/assets/icons/profile-placeholder.svg"}
              alt="profile"
              className="h-12 w-12 sm:h-14 sm:w-14 rounded-full border-2 border-white/30"
            />
            <div className="flex flex-col">
              <p className="body-bold text-white">{user.name}</p>
              <p className="small-regular text-white/80">Basic Member</p>
            </div>
          </Link>
        )}

        <div className="flex flex-col gap-6">
          {/* Main Navigation */}
          <ul className="flex flex-col gap-1">
            {mainNavigationLinks.map(renderLink)}
          </ul>

          {/* Content & Discovery Section */}
          <div className="flex flex-col gap-2">
            <p className="text-xs text-white/60 font-semibold uppercase tracking-wider px-3 sm:px-4">
              Content
            </p>
            <ul className="flex flex-col gap-1">
              {contentLinks.map(renderLink)}
            </ul>
          </div>

          {/* Social & Communication Section */}
          <div className="flex flex-col gap-2">
            <p className="text-xs text-white/60 font-semibold uppercase tracking-wider px-3 sm:px-4">
              Social
            </p>
            <ul className="flex flex-col gap-1">
              {socialLinks.map(renderLink)}
            </ul>
          </div>

          {/* Personal & Account Section */}
          <div className="flex flex-col gap-2">
            <p className="text-xs text-white/60 font-semibold uppercase tracking-wider px-3 sm:px-4">
              Personal
            </p>
            <ul className="flex flex-col gap-1">
              {personalLinks.map(renderLink)}
            </ul>
          </div>
        </div>
      </div>

      <Button
        variant="ghost"
        className="shad-button_ghost text-white/90 hover:text-white hover:bg-white/10 rounded-lg"
        onClick={(e) => handleSignOut(e)}>
        <img src="/assets/icons/logout.svg" alt="logout" className="brightness-0 invert opacity-80" />
        <p className="small-medium lg:base-medium">Logout</p>
      </Button>
    </nav>
  );
};

export default LeftSidebar;
