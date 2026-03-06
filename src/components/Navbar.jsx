import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className='flex items-center justify-between p-4 bg-pink-800 text-yellow-200 text-xl'>
        <div>
            <h1 className='font-bold text-xl'>User details Application</h1>
        </div>

        <div className='flex gap-3'>
           <Link to="/">Home</Link>
           <Link to="/About">About</Link>
           <Link to="/Users ">Users</Link>
        </div>
    </div>
  )
}

export default Navbar