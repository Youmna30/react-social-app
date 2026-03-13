import React from 'react'
import { NavLink } from 'react-router-dom';

const SideBar = () => {
    return (
        <div className='grid grid-cols-2 gap-2 bg-white rounded-2xl p-2 shadow-sm border border-slate-200 xl:hidden'>
            <div >
                <NavLink className="flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-bold transition top-links bg-slate-50 text-slate-700 hover:bg-slate-100" to={"/home/feed"}>
                    <i className="fa-regular fa-newspaper"></i>
                    Feed
                </NavLink>
            </div>
            <div >
                <NavLink className="flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-bold transition top-links bg-slate-50 text-slate-700 hover:bg-slate-100" to={"/home/posts"}>
                    <i className="fa-solid fa-wand-sparkles"></i>
                    My Posts
                </NavLink>
            </div>
            <div >
                <NavLink className="flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-bold transition top-links bg-slate-50 text-slate-700 hover:bg-slate-100" to={"/home/community"}>
                    <i className="fa-solid fa-earth-europe"></i>
                    Community
                </NavLink>
            </div>
            <div >
                <NavLink className="flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-bold transition top-links bg-slate-50 text-slate-700 hover:bg-slate-100" to={"/home/saved"}>
                    <i className="fa-regular fa-bookmark"></i>
                    Saved
                </NavLink>
            </div>
        </div>
    )
}

export default SideBar