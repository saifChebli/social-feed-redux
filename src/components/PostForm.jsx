import React , { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addPost } from '../redux/posts/postActions'
import { toast } from 'react-toastify'


const PostForm = () => {

const [title , setTitle] = useState("")
const [content , setContent] = useState("")
const [category , setCategory] = useState("Technology")

const dispatch = useDispatch()


const handleSubmit = (e) => {
  e.preventDefault()
  if (!title || !content) return toast.warning('Title and Content Fields are required')
  dispatch(addPost({
            id : Date.now(),
            title,
            content ,
            category,
            likes : 0,
            dislikes : 0,
            comments : [],
            date : new Date().toISOString()
    }))
  
  setTitle("")
  setContent("")

}


  return (
    <form onSubmit={handleSubmit} className='bg-white shadow-md p-4 rounded-md'>
      <h1 className='text-lg font-bold mb-3'>Create a Post</h1>
      <input value={title} onChange={(e) => setTitle(e.target.value)} className='border border-gray-300 outline-0 p-2 rounded mb-2' type="text" placeholder='Title'  />
      <textarea value={content} onChange={(e) => setContent(e.target.value)} className='border w-full border-gray-300 outline-0 p-2 rounded mb-2' name="" id="" placeholder="What's on your mind ?"> </textarea>
      <select value={category} onChange={(e) => setCategory(e.target.value)} className='border w-full border-gray-300 outline-0 p-2 rounded mb-2' name="" id="">
        <option value="" disabled>Select a category</option>
        <option value="Technology">Tech</option>
        <option value="Lifestyle">Lifestyle</option>
        <option value="Sports">Sports</option>
        <option value="Entertainment">Entertainment</option>
      </select>
      <button type='submit' className='bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600'>Post</button>
    </form>
  )
}

export default PostForm