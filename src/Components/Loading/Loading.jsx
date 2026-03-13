import React from "react";

const Loading = ({ posts, comments, singlePost, contextLoading }) => {
  return (
    <>
      {comments && (
        <div className="bg-white text-center rounded-2xl border border-slate-200 py-8">
          <span className="text-gray-500 text-sm ">Loading comments...</span>
        </div>
      )}
      {posts && (
        <div className="relative pt-4 h-screen">
          <div className="absolute inset-0 bg-white text-center rounded-2xl pt-4">
            <span className="loading loading-ball loading-xs"></span>
            <span className="loading loading-ball loading-sm"></span>
            <span className="loading loading-ball loading-md"></span>
            <span className="loading loading-ball loading-lg"></span>
            <span className="loading loading-ball loading-xl"></span>
          </div>
        </div>
      )}
      {singlePost && (
        <div className="bg-white text-center rounded-2xl border border-slate-200 py-8">
          <span className="text-gray-500 text-sm ">Loading post...</span>
        </div>
      )}
      {contextLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md bg-black/20">
          <div className="flex items-center gap-3 rounded-xl bg-white px-6 py-4 shadow-lg">
            <span className="text-sm font-semibold">Refreshing</span>
            <i className="fa-solid fa-spinner animate-spin text-blue-500"></i>
          </div>
        </div>
      )}
    </>
  );
};

export default Loading;
