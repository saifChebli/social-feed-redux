import { getPosts , savePosts } from "../../utils/localStorage"


const initialState = {
    posts : getPosts()
}


export const postReducer = (state = initialState , action) => {

    let updatedPosts
    
    switch (action.type) {
        case "ADD_POST":
            updatedPosts = [...state.posts , action.payload]
            savePosts(updatedPosts)
            return {
                posts : updatedPosts
            }
        case "ADD_LIKE":
            updatedPosts = state.posts.map(post => post.id === action.payload ? {...post , likes : post.likes + 1} : post)
            savePosts(updatedPosts)
            return {
                posts : updatedPosts
            }
        case "ADD_DISLIKE":
            updatedPosts = state.posts.map(post => post.id === action.payload ? {...post , dislikes : post.dislikes + 1} : post)
            savePosts(updatedPosts)
            return {
                posts : updatedPosts
            }
        case "DELETE_POST": 
                updatedPosts = state.posts.filter(post => post.id !== action.payload)
                savePosts(updatedPosts)
            return {
                posts : updatedPosts
            }

        case "ADD_COMMENT": 
            updatedPosts = state.posts.map(post => post.id === action.payload.id ? {...post , comments : [...post.comments , action.payload.comment]} : post)
            savePosts(updatedPosts)
            return {
                posts : updatedPosts
            }
    
        default:
            return state;
    }
}