import React from 'react'
import NavBar from '../../Components/NavBar/NavBar'
import { Outlet } from 'react-router-dom'

function Layout() {
    return (
        <div className='grid lg:grid-cols-2 '>
            <NavBar />
            <Outlet />
        </div>

    )
}

export default Layout