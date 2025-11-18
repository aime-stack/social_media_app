import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";

import { Button } from "../ui/button";
import { useUserContext } from "@/context/AuthContext";
import { useSignOutAccount } from "@/lib/react-query/queries";
import {
  mainNavigationLinks,
  contentLinks,
  socialLinks,
  personalLinks,
} from "@/constants";

const Topbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useUserContext();
  const { mutate: signOut, isSuccess } = useSignOutAccount();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isSuccess) navigate(0);
  }, [isSuccess, navigate]);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  const menuSections = [
    { title: "Main", links: mainNavigationLinks },
    { title: "Content", links: contentLinks },
    { title: "Social", links: socialLinks },
    { title: "Personal", links: personalLinks },
  ];

  return (
    <section className="topbar">
      <div className="relative flex-between py-3 px-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            onClick={toggleMenu}
            className="flex flex-col gap-1.5 rounded-lg p-2 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/60"
          >
            <span
              className={`h-0.5 w-5 rounded-full bg-slate-700 transition ${
                isMenuOpen ? "translate-y-1 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-4 rounded-full bg-slate-700 transition ${
                isMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 rounded-full bg-slate-700 transition ${
                isMenuOpen ? "-translate-y-1 -rotate-45" : ""
              }`}
            />
          </button>

          <Link to="/" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl border-2 border-primary-500/30 bg-gradient-to-br from-indigo-500 to-purple-500 text-xs uppercase tracking-wide text-white flex items-center justify-center font-bold">
              S
            </div>
            <span className="text-sm font-semibold uppercase tracking-[0.15em] text-slate-900">
              SocialWave
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Link 
            to="/messages" 
            className="relative flex-center p-2 rounded-full hover:bg-slate-100 transition-colors"
            aria-label="Messages"
          >
            <img
              src="/assets/icons/chat.svg"
              alt="messages"
              className="h-5 w-5 opacity-70"
            />
          </Link>
          <Link 
            to="/notifications" 
            className="relative flex-center p-2 rounded-full hover:bg-slate-100 transition-colors"
            aria-label="Notifications"
          >
            <img
              src="/assets/icons/posts.svg"
              alt="notifications"
              className="h-5 w-5 opacity-70"
            />
            <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></span>
          </Link>
          <Link to={`/profile/${user.id}`} className="flex-center">
            <img
              src={user.imageUrl || "/assets/icons/profile-placeholder.svg"}
              alt="profile"
              className="h-9 w-9 rounded-full border-2 border-slate-200"
            />
          </Link>
        </div>

        {isMenuOpen && (
          <div className="absolute left-0 right-0 top-full bg-white border-t border-slate-200 shadow-2xl max-h-[calc(100vh-64px)] overflow-y-auto">
            <nav className="flex flex-col gap-5 px-4 py-4">
              {menuSections.map(({ title, links }) => (
                <div key={title} className="flex flex-col gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {title}
                  </p>
                  <ul className="flex flex-col gap-1">
                    {links.map((link) => (
                      <li key={`${title}-${link.label}`}>
                        <NavLink
                          to={link.route}
                          onClick={() => setIsMenuOpen(false)}
                          className={({ isActive }) =>
                            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-left transition ${
                              isActive
                                ? "bg-primary-500/10 text-primary-600"
                                : "text-slate-700 hover:bg-slate-100"
                            }`
                          }>
                          <img
                            src={link.imgURL}
                            alt={link.label}
                            className="h-5 w-5 opacity-70"
                          />
                          <span className="text-sm font-medium">
                            {link.label}
                          </span>
                          {link.badge && link.badge > 0 && (
                            <span className="ml-auto rounded-full bg-red-500 px-2 py-0.5 text-xs font-semibold text-white">
                              {link.badge}
                            </span>
                          )}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        )}
      </div>
    </section>
  );
};

export default Topbar;
