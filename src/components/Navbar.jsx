import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-blue-600 text-white px-4 py-3 flex justify-between items-center'>
        <h1 className='text-lg font-bold'>SOCIAL FEED</h1>
        <ul className='flex gap-6'>
            <li>Home</li>
            <li>My Posts</li>
            <li>Profile</li>
        </ul>
    </nav>
  )
}

export default Navbar