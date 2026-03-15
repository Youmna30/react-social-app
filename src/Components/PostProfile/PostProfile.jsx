import React from "react";
import defaultPp from "../../assets/default-profile.png";
import { useNavigate } from "react-router-dom";

const PostProfile = ({ post }) => {
  const navigate = useNavigate();

  function handleButton() {
    navigate(`/posts/${post.id}`);
  }

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_6px_rgba(15,23,42,.05)] transition hover:shadow-sm">
        <div className="p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <img
                alt={post.user.name}
                className="size-10 rounded-full object-cover"
                src={post.user.photo ? post.user.photo : defaultPp}
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold text-slate-900">
                  {post.user.name}
                </p>
                <p className="truncate text-xs font-semibold text-slate-500">
                  {post.user.username
                    ? `@${post.user.username}`
                    : post.user.name}
                </p>
              </div>
            </div>
            <button
              onClick={handleButton}
              className="rounded-md px-2 py-1 text-xs font-bold text-[#1877f2] transition hover:bg-[#e7f3ff] cursor-pointer"
            >
              View details
            </button>
          </div>
          <div className="pt-3">
            <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-slate-800">
              {post.body ? post.body : "No text content"}
            </p>
          </div>
        </div>
        <div className="border-y border-slate-200 bg-slate-950/95">
          {post.image && (
            <img
              alt="post"
              className="max-h-140  w-full object-contain"
              src={post.image}
            />
          )}
        </div>
        <div className="flex flex-col gap-2 border-t border-slate-200 px-4 py-3 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <span className="inline-flex items-center gap-2 font-semibold">
              <i className="fa-regular fa-thumbs-up text-[#1877f2]"></i>
              {post.likesCount} likes
            </span>
            <span className="inline-flex items-center gap-2 font-semibold">
              <i className="fa-solid fa-retweet text-[#1877f2]"></i>
              {post.sharesCount} shares
            </span>
            <span className="inline-flex items-center gap-2 font-semibold">
              <i className="fa-regular fa-comment text-[#1877f2]"></i>
              {post.commentsCount} comments
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
            <i className="fa-regular fa-clock"></i>
            {new Date(post.createdAt).toLocaleString("en-GB", {
              day: "numeric",
              month: "short",
              hour: "numeric",
              minute: "2-digit",
            })}
          </span>
        </div>
      </div>
    </>
  );
};

export default PostProfile;
