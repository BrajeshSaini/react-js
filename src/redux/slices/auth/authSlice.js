import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const main_api = 'http://localhost:5000/api/';

// ==============================
// Login API
// ==============================
export const login = createAsyncThunk(
    'auth/login',
    // async (loginData) =>{
    //     const res = await axios.post(`${main_api}auth/login`,loginData);
    //     return res.data;
    // }

    // rejectWithValue show error who come from api or setup in catch block for show currect message
    async (loginData, { rejectWithValue }) => {
        try {
            const res = await axios.post(`${main_api}auth/login`, loginData);
            return res.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || { msg: "Login failed" });
        }
    }
)

// ==============================
// Signup API
// ==============================
export const signup = createAsyncThunk(
    'auth/signup',
    async (signupData,{rejectWithValue}) => {
        try{
            const res = await axios.post(`${main_api}auth/signup`, signupData);
            return res.data;
        }
        catch(error){
            return rejectWithValue(error.response?.data || {msg: "sign up faild"})
        }
    }
)



// For check user login or not
// const user = JSON.parse(localStorage.getItem('user'));
// const token = JSON.parse(localStorage.getItem('token'))

const user = JSON.parse(localStorage.getItem("user"));
const token = localStorage.getItem("token");

// ==============================
// Initial State
// ==============================
const initialState = {
    msg:'',
    user: user || null,
    token: token || null,
    isAuthenticate: !!token,
    // status: "idle",
    status: "idle", // idle | loading | success | failed
    error:null
}


const authSlice = createSlice({
    name: 'auth',
    initialState,
    extraReducers : (bundle) =>{
        
        // Login
        bundle
            .addCase(login.pending,(state)=>{
                state.status = 'loadding';
                state.error = null;
            })

            .addCase(login.fulfilled, (state, action)=>{
                state.status = 'successed';
                state.user = action.payload.user;
                state.token = action.payload.token;
                state.msg = action.payload.msg;
                state.isAuthenticate = true;


                // Save to localStorage
                localStorage.setItem("user", JSON.stringify(action.payload.user));
                localStorage.setItem("token", action.payload.token);
            })

     
            // If need to show error message also then use action with state if not only show state like productSlice.js
            .addCase(login.rejected, (state, action) => {
                    state.status = "failed";
                    state.error = action.payload?.msg || action.error.message;
            })


        // Signup
        bundle
            .addCase(signup.pending, (state)=>{
                state.status = 'loadding';
            })

            .addCase(signup.fulfilled, (state, action)=>{
                state.status = 'successed'
                state.user = action.payload.user ? action.payload.user : '';
                state.token = action.payload.token ? action.payload.token : '';
                state.msg = action.payload.msg;
            })
            
            // .addCase(signup.rejected, (state)=>{
            //     state.status = "failed",
            //     state.error = action.error.message
            // })

            // If need to show error message also then use action with state if not only show state like productSlice.js
            .addCase(signup.rejected, (state,action)=>{
                 console.log(action); // Check this
                state.status = "failed",
                state.error = action.payload?.msg || action.error.message;
            })

    
    },

    // Logout
    reducers:{
        logout:(state) =>{
             state.user = null;
                state.token = null;
                state.isAuthenticate = false;
                state.status = 'idle';

                // Save to localStorage
                localStorage.removeItem("user");
                localStorage.removeItem("token");
        }
    }
})

// Now need to export Action -
export const { logout } = authSlice.actions;     // 'authSlice'  slice ke under jo bhi 'actions' hai unko paas karege. jaha par 'action -> logout' hai 'authSlice' main se.
export default authSlice.reducer;

