import React from 'react'
import Create from './Create'

const Dashboard = () => {
  return (
    <div className='flex flex-col justify-center w-5/6 mx-auto mt-10 p-4 bg-black border border-[#2f3336ff] rounded-lg shadow-lg'>  
      <h1 className='font-bold text-xl text-white border border-[#2f3336ff] inline p-2 text-center  mt-3 hover:text-white hover:rounded-xl rounded'>Dashboard</h1>
      <Create/>
    </div>
  )
}

export default Dashboard
