import React from 'react'
import avatar from "../../assets/alex-avatar.png"

function NavBar() {
    return (
        <>
            <div className='p-10 text-white min-h-screen bg-[linear-gradient(rgba(20,71,230,0.8),rgba(20,71,230,0.8)),url("assets/signup-bg-DGRfriy9.png")]   bg-cover'>
                <div className='flex items-center gap-3'>
                    <div className="size-12 font-bold bg-white/40 border border-white/30 rounded-xl flex items-center justify-center cursor-pointer">
                        <a className="text-lg">S</a>
                    </div>
                    <div>
                        <a className="text-2xl font-bold cursor-pointer">SocialHub</a>
                    </div>
                </div>
                <div className='mb-6'>
                    <h1 className='text-5xl font-bold pb-4'>
                        Welcome Back <br/>
                        <span className='bg-linear-to-r from-cyan-300 to-cyan-100 bg-clip-text text-transparent'> to SocialHub App </span>
                    </h1>
                    <p>Signin to connect people all over the world</p>
                </div>
                <div className='grid lg:grid-cols-2 gap-4 mb-6'>
                    <div className='flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-4 py-2 hover:scale-105 transition-transform duration-200'>
                        <div className="flex items-center justify-center  rounded-xl bg-teal-400/20 text-green-300 size-10">
                            <i className="fa-solid fa-message"></i>
                        </div>
                        <div>
                            <p>Real-time Chat</p>
                            <p>Instant messaging</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-4 py-2 hover:scale-105 transition-transform duration-200'>
                        <div className="flex items-center justify-center  rounded-xl bg-blue-400/20 text-blue-100 size-10">
                            <i className="fa-solid fa-image"></i>
                        </div>
                        <div>
                            <p>Share Media</p>
                            <p>Photos & videos</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-4 py-2 hover:scale-105 transition-transform duration-200'>
                        <div className="flex items-center justify-center  rounded-xl bg-pink-400/20 text-pink-100 size-10">
                            <i className="fa-solid fa-bell"></i>
                        </div>
                        <div>
                            <p>Smart Alerts</p>
                            <p>Stay updated</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-4 py-2 hover:scale-105 transition-transform duration-200'>
                        <div className="flex items-center justify-center  rounded-xl bg-teal-400/20 text-green-300 size-10">
                            <i className="fa-solid fa-users"></i>
                        </div>
                        <div>
                            <p>Communities</p>
                            <p>Find your tribe</p>
                        </div>
                    </div>
                </div>
                <div className='flex items-center gap-5'>
                    <div >
                        <h3 className='flex items-center gap-2'>
                            <span>
                                <i className="fa-solid fa-users"></i>
                            </span>
                            <span className='text-2xl font-bold'>2M+</span>
                        </h3>
                        <p>Active Users</p>
                    </div>
                    <div>
                        <h3 className='flex items-center gap-2'>
                            <span>
                                <i className="fa-solid fa-heart"></i>
                            </span>
                            <span className='text-2xl font-bold'>10M+</span>
                        </h3>
                        <p>Posts Shared</p>
                    </div> <div>
                        <h3 className='flex items-center gap-2'>
                            <span>
                                <i className="fa-solid fa-message"></i>
                            </span>
                            <span className='text-2xl font-bold'>50M+</span>
                        </h3>
                        <p>Message Sent</p>
                    </div>
                </div>
                <div className='bg-white/20 border border-white/30 backdrop-blur-sm rounded-xl p-4 hover:bg-white/25 transition-colors duration-200'>
                    <div className="text-yellow-300 my-4">
                        <i className="fa-solid fa-star  hover:scale-110 transition-transform duration-200"></i>
                        <i className="fa-solid fa-star  hover:scale-110 transition-transform duration-200"></i>
                        <i className="fa-solid fa-star  hover:scale-110 transition-transform duration-200"></i>
                        <i className="fa-solid fa-star  hover:scale-110 transition-transform duration-200"></i>
                        <i className="fa-solid fa-star  hover:scale-110 transition-transform duration-200"></i>
                    </div>
                    <p className='text-lg italic my-4 max-w-xl'>
                        "SocialHub has completely changed how I connect with friends and discover new communities. The experience is seamless!"
                    </p>
                    <div>
                        <div className='flex items-center gap-3'>
                            <img src={avatar} className="size-12 rounded-full" />
                            <div>
                                <p className='italic'>Alex Johnson</p>
                                <p className="text-sm text-gray-300">Product Designer</p>
                            </div>

                        </div>
                    </div>
                </div>
            </div>



        </>

    )
}

export default NavBar