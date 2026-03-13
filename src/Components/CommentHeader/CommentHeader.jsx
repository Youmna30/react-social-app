import React from "react";

const CommentHeader = ({ counts }) => {
  return (
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
      <div className="flex items-center gap-2">
        <span className="text-sm font-extrabold  tracking-wide text-slate-700">
          Comments
        </span>
        <span className="rounded-full bg-[#e7f3ff] px-2 py-0.5 text-[11px] font-bold text-[#1877f2]">
          {counts}
        </span>
      </div>
      <div className="dropdown dropdown-center ">
        <select className="m-1 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2.5 text-xs font-bold text-slate-700 outline-none ring-[#1877f2]/20 focus:border-[#1877f2] focus:bg-white focus:ring-2">
          <option>Most relevant</option>
          <option>Newest</option>
        </select>
      </div>
    </div>
  );
};

export default CommentHeader;
