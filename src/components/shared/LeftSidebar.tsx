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
          isActive && "bg-primary-500"
        }`}>
        <NavLink
          to={link.route}
          className="flex gap-4 items-center p-4 relative">
          <img
            src={link.imgURL}
            alt={link.label}
            className={`group-hover:invert-white ${
              isActive && "invert-white"
            }`}
            width={20}
            height={20}
          />
          <span className="flex-1">{link.label}</span>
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
      <div className="flex flex-col gap-8">
        <Link to="/" className="flex gap-3 items-center">
          <img
            src="/assets/images/logo.svg"
            alt="logo"
            width={170}
            height={36}
          />
        </Link>

        {isLoading || !user.email ? (
          <div className="h-14">
            <Loader />
          </div>
        ) : (
          <Link to={`/profile/${user.id}`} className="flex gap-3 items-center">
            <img
              src={user.imageUrl || "/assets/icons/profile-placeholder.svg"}
              alt="profile"
              className="h-14 w-14 rounded-full"
            />
            <div className="flex flex-col">
              <p className="body-bold">{user.name}</p>
              <p className="small-regular text-light-3">@{user.username}</p>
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
            <p className="text-xs text-light-4 font-semibold uppercase tracking-wider px-4">
              Content
            </p>
            <ul className="flex flex-col gap-1">
              {contentLinks.map(renderLink)}
            </ul>
          </div>

          {/* Social & Communication Section */}
          <div className="flex flex-col gap-2">
            <p className="text-xs text-light-4 font-semibold uppercase tracking-wider px-4">
              Social
            </p>
            <ul className="flex flex-col gap-1">
              {socialLinks.map(renderLink)}
            </ul>
          </div>

          {/* Personal & Account Section */}
          <div className="flex flex-col gap-2">
            <p className="text-xs text-light-4 font-semibold uppercase tracking-wider px-4">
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
        className="shad-button_ghost"
        onClick={(e) => handleSignOut(e)}>
        <img src="/assets/icons/logout.svg" alt="logout" />
        <p className="small-medium lg:base-medium">Logout</p>
      </Button>
    </nav>
  );
};

export default LeftSidebar;
