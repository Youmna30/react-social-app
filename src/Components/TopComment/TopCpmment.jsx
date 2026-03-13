import React, { useState } from "react";
import defaultPp from "../../assets/default-profile.png";
import Comments from "../Comments/Comments";

const TopCpmment = ({ comment, handleAllComments }) => {
  return (
    <>
      {comment && (
        <div className="mx-4 mb-4 rounded-2xl border border-slate-200 bg-slate-50 p-3">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-slate-500">
            Top comment
          </p>
          <div className="flex items-start gap-2">
            <img
              src={
                comment?.commentCreator?.photo
                  ? comment?.commentCreator?.photo
                  : defaultPp
              }
              alt="Profile Picture"
              className="size-8 rounded-full object-cover"
            />
            <div className="min-w-0 flex-1 rounded-2xl bg-white px-3 py-2">
              <p className="truncate text-xs font-bold text-slate-900">
                {comment.commentCreator.name}
              </p>
              <p className="mt-0.5 whitespace-pre-wrap text-sm text-slate-700">
                {comment.content}
              </p>
            </div>
          </div>
          <button
            onClick={handleAllComments}
            className="mt-2 text-xs font-bold text-[#1877f2] hover:underline cursor-pointer"
          >
            View all comments
          </button>
        </div>
      )}
    </>
  );
};

export default TopCpmment;
