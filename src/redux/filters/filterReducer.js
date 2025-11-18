

const initialState = {
    category : "All",
    sort : "Newest",
    
}


export const filterReducer = (state = initialState , action) => {
    switch (action.type) {
        case "SET_CATEGORY":
            return {
              ...state , category : action.payload
            }
    
        default:
            return state;
    }
}