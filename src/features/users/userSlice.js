import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"


export const fetchUsers = createAsyncThunk(
    "users/fetchUsers",
    async()=>{
        const response = await fetch("https://jsonplaceholder.typicode.com/users")
        const data = await response.json()

        return data.map((user)=>user.name)
    }
)

const initialState = {
    users:[],
    loading:false,
    error:null
}
const userSlice = createSlice({
    name:"users",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(fetchUsers.pending, (state)=>{
            state.loading = true
        })
        .addCase(fetchUsers.fulfilled,(state,action)=>{
            state.loading = false
            state.users = action.payload
        })
        .addCase(fetchUsers.rejected,(state)=>{
            state.loading = false
            state.error = "failed to fetch user"
        })
    }
})
export default userSlice.reducer