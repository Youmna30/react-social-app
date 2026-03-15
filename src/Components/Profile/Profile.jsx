import React, { useContext, useState } from "react";
import HomeNavBar from "../HomeNavBar/HomeNavBar";
import defaultPp from "../../assets/default-profile.png";
import Posts from "../Posts/Posts";
import axios from "axios";
import Loading from "../Loading/Loading";
import Error from "../Error/Error";
import { useQuery } from "@tanstack/react-query";
import { authContext } from "../../Context/AuthContext";
import PostProfile from "../PostProfile/PostProfile";

const Profile = () => {
  const { userId } = useContext(authContext);
  const [isSaved, setSaved] = useState(false);
  function getMyProfile() {
    return axios.get("https://route-posts.routemisr.com/users/profile-data", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
  }
  function getMyBookmarks() {
    return axios.get("https://route-posts.routemisr.com/users/bookmarks", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
  }
  function getMyPosts() {
    return axios.get(
      `https://route-posts.routemisr.com/users/${userId}/posts`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
  }
  const {
    data: profileData,
    isLoading: profileLoading,
    isError: profileError,
    error: profileErrorMessage,
  } = useQuery({
    queryFn: getMyProfile,
    queryKey: ["getMyProfile", userId],
  });
  const {
    data: bookmarksData,
    isLoading: bookmarksLoading,
    isError: bookmarksError,
    error: bookmarksErrorMessage,
  } = useQuery({
    queryFn: getMyBookmarks,
    queryKey: ["getMyBookmarks", userId],
  });
  const {
    data: postsData,
    isLoading: postsLoading,
    isError: postsError,
    error: postsErrorMessage,
  } = useQuery({
    queryFn: getMyPosts,
    queryKey: ["getMyPosts", userId],
  });

  function changeState() {
    setSaved(!isSaved);
  }
  if (profileLoading || bookmarksLoading || postsLoading) {
    return <Loading posts={true} />;
  }
  if (profileError) {
    return <Error errorMessage={profileErrorMessage} />;
  }
  if (bookmarksError) {
    return <Error errorMessage={bookmarksErrorMessage} />;
  }
  if (postsError) {
    return <Error errorMessage={postsErrorMessage} />;
  }
  const profile = profileData?.data.data.user;
  const bookmarks = bookmarksData?.data.data.bookmarks;
  const posts = postsData?.data.data.posts;

  return (
    <>
      <HomeNavBar />
      <div className="mx-auto max-w-7xl px-3 py-3.5">
        <div className="space-y-5 sm:space-y-6">
          <div className=" relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_2px_10px_rgba(15,23,42,.06)] sm:rounded-[28px]">
            <div className="group/cover  h-44 bg-[linear-gradient(112deg,#0f172a_0%,#1e3a5f_36%,#2b5178_72%,#5f8fb8_100%)] sm:h-52 lg:h-60"></div>
            <div className="h-140 sm:h-120 lg:h-70  bg-white"></div>
            <div className="rounded-3xl border border-white/60 bg-white/92 p-5  backdrop-blur-xl sm:p-7 absolute inset-x-10 top-36 bottom-0">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="flex items-center gap-4">
                  <div>
                    <img
                      src={profile.photo ? profile.photo : photo.defaultPp}
                      alt="profile picture"
                      className="size-28 rounded-full border-4 border-white object-cover shadow-md ring-2 ring-[#dbeafe]"
                    />
                  </div>
                  <div>
                    <h2 className="truncate text-2xl font-black tracking-tight text-slate-900 sm:text-4xl">
                      {profile.name}
                    </h2>
                    <p className="mt-1 text-lg font-semibold text-slate-500 sm:text-xl">
                      @{profile.username}
                    </p>
                    <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#d7e7ff] bg-[#eef6ff] px-3 py-1 text-xs font-bold text-[#0b57d0]">
                      <i className="fa-solid fa-user-group"></i>
                      Route Posts member
                    </div>
                  </div>
                </div>
                <div className="grid w-full grid-cols-3 gap-2 lg:w-130">
                  <div className="rounded-2xl border border-slate-200 bg-white px-3 py-3 text-center sm:px-4 sm:py-4">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 sm:text-xs">
                      Followers
                    </p>
                    <p className="mt-1 text-2xl font-black text-slate-900 sm:text-3xl">
                      {profile.followersCount}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white px-3 py-3 text-center sm:px-4 sm:py-4">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 sm:text-xs">
                      Following
                    </p>
                    <p className="mt-1 text-2xl font-black text-slate-900 sm:text-3xl">
                      {profile.followingCount}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white px-3 py-3 text-center sm:px-4 sm:py-4">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 sm:text-xs">
                      Bookmarks
                    </p>
                    <p className="mt-1 text-2xl font-black text-slate-900 sm:text-3xl">
                      {profile.bookmarksCount}
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-5 grid gap-4 lg:grid-cols-[1.3fr_.7fr]">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <h3 className="text-sm font-extrabold text-slate-800">
                    About
                  </h3>
                  <div className="mt-3 space-y-2 text-sm text-slate-600">
                    <p className="flex items-center gap-2">
                      <i className="fa-regular fa-envelope"></i>
                      {profile.email}
                    </p>
                    <p className="flex items-center gap-2">
                      <i className="fa-solid fa-user-group"></i>
                      Active on Route Posts
                    </p>
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  <div className="rounded-2xl border border-[#dbeafe] bg-[#f6faff] px-4 py-3">
                    <p className="text-xs font-bold uppercase tracking-wide text-[#1f4f96]">
                      My posts
                    </p>
                    <p className="mt-1 text-2xl font-black text-slate-900">
                      {postsData?.data.meta.pagination.total}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#dbeafe] bg-[#f6faff] px-4 py-3">
                    <p className="text-xs font-bold uppercase tracking-wide text-[#1f4f96]">
                      Saved posts
                    </p>
                    <p className="mt-1 text-2xl font-black text-slate-900">
                      {bookmarksData?.data.meta.pagination.total}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <div className="grid w-full grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1.5 sm:inline-flex sm:w-auto sm:gap-0">
                <button
                  onClick={changeState}
                  className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition ${isSaved ? "text-slate-600" : "bg-white text-[#1877f2] shadow-sm"} cursor-pointer`}
                >
                  <i className="fa-regular fa-file-lines"></i>
                  My Posts
                </button>
                <button
                  onClick={changeState}
                  className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition ${!isSaved ? "text-slate-600" : "bg-white text-[#1877f2] shadow-sm"} hover:text-slate-900 cursor-pointer`}
                >
                  <i className="fa-regular fa-bookmark"></i>
                  Saved
                </button>
              </div>
              <span className="rounded-full bg-[#e7f3ff] px-3 py-1 text-xs font-bold text-[#1877f2]">
                {isSaved
                  ? bookmarksData?.data.meta.pagination.total
                  : postsData?.data.meta.pagination.total}
              </span>
            </div>
            <div className="space-y-3">
              {isSaved ? (
                bookmarks.map((post) => (
                  <PostProfile key={post.id} post={post} />
                ))
              ) : (
                <Posts profile={true} />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
