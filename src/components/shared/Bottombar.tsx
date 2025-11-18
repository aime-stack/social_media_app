import { Link, useLocation } from "react-router-dom";

import { bottombarLinks } from "@/constants";

const Bottombar = () => {
  const { pathname } = useLocation();

  return (
    <section className="bottom-bar">
      {bottombarLinks.map((link) => {
        const isActive = pathname === link.route;
        return (
          <Link
            key={`bottombar-${link.label}`}
            to={link.route}
            className={`${
              isActive 
                ? "text-primary-500" 
                : "text-slate-500"
            } flex-center flex-col gap-1 p-2 transition-colors hover:text-primary-500`}>
            <img
              src={link.imgURL}
              alt={link.label}
              width={20}
              height={20}
              className={`${isActive ? "opacity-100" : "opacity-60"}`}
            />

            <p className="text-[10px] font-medium leading-tight">{link.label}</p>
          </Link>
        );
      })}
    </section>
  );
};

export default Bottombar;
