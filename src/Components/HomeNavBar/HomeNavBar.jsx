import React from "react";
import logo from "../../assets/route.png";
import defaultPp from "../../assets/default-profile.png";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { authContext } from "../../Context/AuthContext";

const HomeNavBar = () => {
  const { setUserToken, setUserId } = useContext(authContext);
  const navigate = useNavigate();
  function logout() {
    localStorage.removeItem("token");
    setUserToken(null);
    setUserId(null);
    navigate("/login");
  }
  return (
    <div className="navbar sticky top-0 bg-white/95 shadow-sm flex items-center justify-between z-50">
      <div>
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="logo"
            className="size-9 rounded-xl object-cover"
          />
          <h1 className="hidden sm:block  text-xl font-extrabold text-slate-900">
            Route Posts
          </h1>
        </div>
      </div>
      <div className="flex items-center gap-1 rounded-2xl border border-slate-200 bg-slate-50/90 px-1 py-1 sm:px-1.5">
        <NavLink
          className="nav-link flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-sm font-extrabold transition sm:gap-2 sm:px-3.5 hover:bg-white/90 hover:text-slate-900"
          to={"/home/feed"}
        >
          <span>
            <i className="fa-regular fa-house fa-lg"></i>
          </span>
          <span className="hidden sm:block">Feed</span>
        </NavLink>
        <NavLink
          className="nav-link flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-sm font-extrabold transition sm:gap-2 sm:px-3.5 hover:bg-white/90 hover:text-slate-900"
          to={"/profile"}
        >
          <span>
            <i className="fa-regular fa-user fa-lg"></i>
          </span>
          <span className="hidden sm:block">Profile</span>
        </NavLink>
        <NavLink
          className="nav-link flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-sm font-extrabold transition sm:gap-2 sm:px-3.5 hover:bg-white/90 hover:text-slate-900"
          to={"/z"}
        >
          <span>
            {" "}
            <i className="fa-regular fa-comment fa-lg"></i>{" "}
          </span>
          <span className="hidden sm:block">Notifications</span>
        </NavLink>
      </div>
      <div>
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="px-2 py-1.5 border border-slate-200 bg-slate-50 rounded-full avatar flex items-center gap-2 cursor-pointer transition hover:bg-slate-100"
          >
            <div className="size-8 rounded-full">
              <img alt="profile-picture" src={defaultPp} />
            </div>
            <span className="hidden md:block text-sm text-slate-800">
              Youmna
            </span>
            <i className="fa-solid fa-bars"></i>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content mt-2 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-lg"
          >
            <li>
              <Link
                to={"/profile"}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm  text-slate-700 hover:bg-slate-100"
              >
                <span>
                  <i className="fa-regular fa-user"></i>
                </span>
                Profile
              </Link>
            </li>
            <li>
              <a className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100">
                <i className="fa-solid fa-gear"></i>
                Settings
              </a>
            </li>

            <li className="my-1 border-t border-slate-200">
              <button
                onClick={logout}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-rose-600 hover:bg-rose-50"
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default HomeNavBar;
