import React , { useState } from 'react'
import { useSelector , useDispatch } from 'react-redux'
import { Heart , Trash , ThumbsDown } from 'lucide-react'
import { addLike , addDislike , addComment , deletePost} from '../redux/posts/postActions'

const PostList = () => {

// const posts = useSelector(state => state.posts)

const { posts } = useSelector(state => state.posts)

const dispatch = useDispatch()

const [newComment , setNewComment] = useState("")

const { category } = useSelector(state => state.filters)

const filteredPosts = category === "All" ? posts : posts.filter(post => post.category === category)

const handleDelete = (postId) => {
  if(confirm("Are you sure !! Post will be deleted !")){
    dispatch({type : "DELETE_POST" , payload : postId})
  }
}

  return (
    <div className='space-y-4 mt-6'>
      {
        filteredPosts.map(post => (
          <div className='bg-white p-4 rounded shadow'>
            <div className='flex justify-between items-center'>
              <h2 className='text-xl font-semibold'>{post.title}</h2>
              <p className='text-gray-600'>{new Date(post.date).toISOString().slice(0 , 10)}</p>
            </div>
            <p className='text-gray-600'>{post.content}</p>
            <p className='text-sm text-gray-400'>{post.category}</p>
            <div className='flex items-center gap-4 my-4'>
              <div className='flex items-center gap-2'>
                <Heart onClick={() => dispatch(addLike(post.id))} className='text-blue-500 cursor-pointer hover:text-blue-600' />
                <span>{post.likes}</span>
              </div>
              <div className='flex items-center gap-2'>
                <ThumbsDown onClick={() => dispatch(addDislike(post.id))} className='text-blue-500 cursor-pointer hover:text-blue-600' />
                <span>{post.dislikes}</span>
              </div>
              <Trash onClick={() => handleDelete(post.id)} className='text-red-500'/>
            </div>
            <div className='mt-2'>
              <h4 className='font-semibold'>Comments ({post.comments.length}) : </h4>
              {
                post.comments.map(comment => (
                  <p className='text-sm text-gray-700 my-2'>{comment}</p>
                ))
              }
              <div className='mt-2 flex'>
                 <input value={newComment} onChange={(e) => setNewComment(e.target.value)} className='border border-gray-200 outline-0 p-1 rounded flex-grow' placeholder='Add a comment' type="text" />
                 <button onClick={() => {
                      dispatch(addComment(post.id , newComment))
                      setNewComment("")
                    } 
                  }
                      className='bg-green-500 text-white px-4 py-2 rounded ml-2'
                 >
                        Add
                  </button>
              </div>
            </div>
          </div>
        ))
      }
    </div>
  )
}

export default PostList