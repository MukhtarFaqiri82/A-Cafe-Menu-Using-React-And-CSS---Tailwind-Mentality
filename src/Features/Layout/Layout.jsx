import React from 'react'
import SideBar from './SideBar'
function Layout({ children }) {
    return (
        <main className='h-screen p-6 bg-amber-500 flex justify-center items-center'>
            <section className='h-full w-full bg-rose-500 rounded-xl flex overflow-hidden'>
                <SideBar />
                <section className='w-8/10 bg-rose-300'>{children}</section>
            </section>
        </main>
    )
}

export default Layout