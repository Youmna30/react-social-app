import React from "react";
import defaultPp from "../../assets/default-profile.png";
import { Link } from "react-router-dom";

function Friend({ suggestion }) {
  const { name, username, photo, mutualFollowersCount, followersCount } =
    suggestion;

  return (
    <div className="rounded-xl border border-slate-200 p-2.5">
      <div className="flex items-center justify-between gap-2 bg-white ">
        <div className="flex items-center gap-2 cursor-pointer transition hover:bg-slate-50">
          <img
            src={photo ? photo : defaultPp}
            className="w-10 h-10 rounded-full"
            alt=""
          />
          <div>
            <p className="truncate text-sm font-bold text-slate-900">{name}</p>
            <p className="text-xs text-slate-500">
              {username ? `@${username}` : name}
            </p>
          </div>
        </div>

        <button className="flex items-center gap-1 bg-[#e7f3ff] text-[#1877f2] font-bold px-2 py-1.5 rounded-full text-xs cursor-pointer transition hover:bg-[#d8ebff]">
          <i className="fa-solid fa-user-plus"></i>
          Follow
        </button>
      </div>
      <div className="mt-2 flex items-center gap-2 text-[11px] font-semibold text-slate-500">
        <span className="rounded-full bg-slate-100 px-2 py-0.5">
          {followersCount} followers
        </span>
        <span className="rounded-full bg-[#edf4ff] px-2 py-0.5 text-[#1877f2]">
          {mutualFollowersCount} mutual
        </span>
      </div>
    </div>
  );
}
const SuggestedFriendsXl = ({ suggestions }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-4 h-fit">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 text-base font-extrabold text-slate-900">
          <i className="fa-solid fa-user-group text-[#1877f2]"></i>
          Suggested Friends
        </div>

        <div className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-600">
          5
        </div>
      </div>
      <label className="relative" htmlFor="">
        <i className="fa-solid fa-magnifying-glass absolute text-slate-400 left-3 top-1/2 -translate-y-1/2 fa-sm"></i>
        <input
          type="text"
          placeholder="Search friends..."
          className="w-full mb-3 pl-9 rounded-xl text-sm border border-slate-200 bg-slate-50 px-4 py-2 pr-3 outline-none focus:bg-white focus:border-[#1877f2]"
        />
      </label>

      <div className="space-y-3">
        {suggestions.map((suggestion) => (
          <Friend suggestion={suggestion} key={suggestion._id} />
        ))}
      </div>
      <Link
        to={"/suggestions"}
        className="inline-flex items-center justify-center w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
      >
        View more
      </Link>
    </div>
  );
};

export default SuggestedFriendsXl;
