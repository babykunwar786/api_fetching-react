import React from 'react'
import NavScroll from './Header'
import Footer from './Footer'
import { Outlet } from 'react-router'

export default function CommonLayout() {
    return (
        <>
            <NavScroll/>
            <Outlet/>   
            <Footer/>

        </>
    )
}

