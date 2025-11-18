


export const addPost = (post) => ({type : "ADD_POST" , payload : post})

export const deletePost = (id) => ({type : "DELETE_POST" , payload : id})

export const addLike = (id) => ({type : "ADD_LIKE" , payload : id})

export const addDislike = (id) => ({type : "ADD_DISLIKE" , payload : id})

export const addComment = (id , comment) => ({type : "ADD_COMMENT" , payload : { id , comment }})