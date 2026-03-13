import React from "react";
import HomeNavBar from "../../Components/HomeNavBar/HomeNavBar";
import SideBar from "../../Components/SideBar/SideBar";
import { Outlet } from "react-router-dom";
import SideBarXl from "../../Components/SideBarXl/SideBarXl";
import CreatePost from "../../Components/CreatePost/CreatePost";
import SuggestedFriendsService from "../../Components/SuggestedFriendsService/SuggestedFriendsService";

const HomeLayout = () => {
  return (
    <div>
      <HomeNavBar />
      <div className="mx-auto max-w-7xl px-3 py-3.5">
        <div className=" block xl:hidden space-y-4">
          <SideBar />
          <SuggestedFriendsService xlFlag={false} />
          <SideBarXl />
          <CreatePost />
          <Outlet />
        </div>
        <div className=" hidden xl:grid gap-4 xl:grid-cols-[240px_minmax(0,1fr)_300px] ">
          <SideBarXl />
          <div className="space-y-4">
            <CreatePost />
            <Outlet />
          </div>
          <SuggestedFriendsService xlFlag={true} />
        </div>
      </div>
    </div>
  );
};

export default HomeLayout;
