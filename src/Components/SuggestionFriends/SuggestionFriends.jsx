import React, { useEffect, useState } from "react";
import defaultPp from "../../assets/default-profile.png";
import HomeNavBar from "../HomeNavBar/HomeNavBar";
import { useNavigate } from "react-router-dom";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import axios from "axios";
import Loading from "../Loading/Loading";

function Friend({ suggestion }) {
  const { name, username, photo, mutualFollowersCount, followersCount } =
    suggestion;

  return (
    <div className="rounded-xl border border-slate-200 p-2.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer transition hover:bg-slate-50">
          <img
            src={photo ? photo : defaultPp}
            className="w-10 h-10 rounded-full"
            alt=""
          />
          <div>
            <p className="font-bold text-slate-900">{name}</p>
            <p className="text-sm text-slate-500">
              {username ? `@${username}` : name}
            </p>
          </div>
        </div>

        <button className="flex items-center gap-1 bg-[#e7f3ff] text-[#1877f2] font-bold px-3 py-1.5 rounded-full text-xs cursor-pointer transition hover:bg-[#d8ebff]">
          <i className="fa-solid fa-user-plus"></i>
          Follow
        </button>
      </div>
      <div className="mt-3 flex items-center gap-2 text-[11px] font-semibold text-slate-500">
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

const SuggestionFriends = () => {
  const navigate = useNavigate();

  function getSuggestedFriends(pageParam) {
    return axios.get("https://route-posts.routemisr.com/users/suggestions", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      params: {
        limit: 20,
        page: pageParam,
      },
    });
  }
  const { fetchNextPage, hasNextPage, isFetchingNextPage, data } =
    useInfiniteQuery({
      queryKey: ["getPageSuggestions"],
      queryFn: ({ pageParam }) => getSuggestedFriends(pageParam),
      initialPageParam: 1,
      getNextPageParam: (lastPage) => {
        if (lastPage?.data?.meta.pagination.nextPage) {
          return lastPage?.data?.meta.pagination.nextPage;
        }
        return undefined;
      },
    });

  return (
    <>
      <HomeNavBar />
      <div className="mx-auto max-w-7xl px-3 py-3.5">
        <button
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50 mb-4 cursor-pointer"
          onClick={() => {
            navigate("/home/feed");
          }}
        >
          <i className="fa-solid fa-arrow-left"></i>
          Back to feed
        </button>
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 ">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 text-base font-extrabold text-slate-900">
              <i className="fa-solid fa-user-group text-[#1877f2]"></i>
              Suggested Friends
            </div>

            <div className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-600">
              {hasNextPage
                ? data?.pages[data?.pages?.length - 1].data?.meta?.pagination
                    ?.currentPage * 20
                : data?.pages[data?.pages?.length - 1].data?.meta?.pagination
                    ?.total}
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

          <div className="grid grid-cols-2 gap-3">
            {data?.pages.map((page) =>
              page?.data.data.suggestions.map((suggestion) => (
                <Friend suggestion={suggestion} key={suggestion._id} />
              )),
            )}
          </div>
          {hasNextPage && (
            <button
              disabled={isFetchingNextPage}
              onClick={fetchNextPage}
              className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100 disabled:opacity-60"
            >
              {!isFetchingNextPage ? (
                "Load more users"
              ) : (
                <>
                  <i className="fa-solid fa-spinner animate-spin"></i> Loading
                  more...
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default SuggestionFriends;
