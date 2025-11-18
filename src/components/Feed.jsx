import React from 'react'
import PostForm from './PostForm'
import PostList from './PostList'

const Feed = () => {
  return (
    <div>
        <h1 className='text-3xl font-bold mb-4 text-center'>Social Feed</h1>
        <PostForm />
        <PostList />
    </div>
  )
}

export default Feed