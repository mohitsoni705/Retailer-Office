import React from 'react'
import LeftNav from './LeftNav'
import Header from './Header'
import { Outlet } from 'react-router-dom'

const AppLayout = () => {
  return (
    <div className="flex flex-row h-screen bg-black ">
      {/* Left Sidebar */}
      <div className="w-20 md:w-[190px] 2xl:w-[250px]">
        <LeftNav />
      </div>

      {/* Right Content Area */}
      <div className="flex flex-col flex-1">
        <div className="bg-white">
          <Header />
        </div>
        <div className="flex-1 overflow-auto">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default AppLayout
