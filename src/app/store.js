// import {configureStore} from "@reduxjs/toolkit"
// import counterReducer from "../features/counter/counterSlice"

// export const store = configureStore({
//     reducer: {
//         counter: counterReducer,
//     },
// })


//1...........counter
// import {configureStore} from "@reduxjs/toolkit"
// import CounterReducer from "../features/counter/counterSlice"

// export const store = configureStore({
//     reducer:{
//         counter : CounterReducer
//     }
// })


//2................Fetch Data from API Using createAsyncThunk
import {configureStore} from "@reduxjs/toolkit"
import userReducer from "../features/users/userSlice"

export const store = configureStore({
    reducer:{
        users: userReducer
    }
})