import { Outlet, useLocation } from "react-router-dom";

import Topbar from "@/components/shared/Topbar";
import Bottombar from "@/components/shared/Bottombar";
import LeftSidebar from "@/components/shared/LeftSidebar";
import RightSidebar from "@/components/shared/RightSidebar";

const RootLayout = () => {
  const location = useLocation();
  // Show right sidebar only on home page
  const showRightSidebar = location.pathname === "/";

  return (
    <div className="w-full md:flex h-screen overflow-hidden">
      <Topbar />
      <LeftSidebar />

      <section className="flex flex-1 h-full min-w-0 overflow-hidden">
        <Outlet />
      </section>

      {showRightSidebar && <RightSidebar />}

      <Bottombar />
    </div>
  );
};

export default RootLayout;
