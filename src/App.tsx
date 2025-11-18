import { Routes, Route } from "react-router-dom";

import {
  Home,
  Explore,
  Saved,
  CreatePost,
  Profile,
  EditPost,
  PostDetails,
  UpdateProfile,
  AllUsers,
  Messages,
  VIPChat,
  FriendRequests,
  Notifications,
  Reels,
  Groups,
  Upgrade,
  Boosted,
  Events,
  VideoCall,
} from "@/_root/pages";
import AuthLayout from "./_auth/AuthLayout";
import RootLayout from "./_root/RootLayout";
import SignupForm from "@/_auth/forms/SignupForm";
import SigninForm from "@/_auth/forms/SigninForm";
import { Toaster } from "@/components/ui/toaster";

import "./globals.css";

const App = () => {
  return (
    <main className="flex h-screen">
      <Routes>
        {/* public routes */}
        <Route element={<AuthLayout />}>
          <Route path="/sign-in" element={<SigninForm />} />
          <Route path="/sign-up" element={<SignupForm />} />
        </Route>

        {/* private routes */}
        <Route element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/all-users" element={<AllUsers />} />
          <Route path="/create-post" element={<CreatePost />} />
          <Route path="/update-post/:id" element={<EditPost />} />
          <Route path="/posts/:id" element={<PostDetails />} />
          <Route path="/profile/:id/*" element={<Profile />} />
          <Route path="/update-profile/:id" element={<UpdateProfile />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/vip-chat" element={<VIPChat />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/friend-requests" element={<FriendRequests />} />
          <Route path="/reels" element={<Reels />} />
          <Route path="/groups" element={<Groups />} />
          <Route path="/upgrade" element={<Upgrade />} />
          <Route path="/boosted" element={<Boosted />} />
          <Route path="/events" element={<Events />} />
          <Route path="/video-call" element={<VideoCall />} />
        </Route>
      </Routes>

      <Toaster />
    </main>
  );
};

export default App;
