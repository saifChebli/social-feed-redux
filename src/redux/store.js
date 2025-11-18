import { createStore , combineReducers } from 'redux'
import { postReducer } from './posts/postReducer'
import { filterReducer } from './filters/filterReducer'


const rootReducer = combineReducers({
    posts : postReducer,
    filters : filterReducer
})

const store = createStore(rootReducer)



export default store