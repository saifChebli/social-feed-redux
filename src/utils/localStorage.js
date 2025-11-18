


export const savePosts = (posts) => {
    try {
        localStorage.setItem("posts" , JSON.stringify(posts) )
    } catch (error) {
        console.log(error)
    }
}




export const getPosts = () => {
    try {
        const data = localStorage.getItem("posts")
        return data ? JSON.parse(data) : []
    } catch (error) {
        console.log(error)
        return []
    }
}