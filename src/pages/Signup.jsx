import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { signup } from "../redux/slices/auth/authSlice";
import { useNavigate } from "react-router";

export const Signup = () =>{

    const navigate = useNavigate();

    const signupDispatch = useDispatch();

    const [signupData, setSignupData]=useState({
        name: '',
        email: '',
        password: ''
    })

    const handleChange = (e) =>{
        const {name, value} = e.target;
        setSignupData((prev_default)=>({...prev_default, [name]:value}))

    }


    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await signupDispatch(signup(signupData)).unwrap();               
                                                                            /*

                                                                                for rediect use two option 1 is useEffect and option 2 is unwrap()

                                                                                option 1 - 
                                                                                        const handleSubmit = (e) => {
                                                                                            e.preventDefault()
                                                                                            dispatch(signup(signupData))
                                                                                        }

                                                                                        useEffect(() => {
                                                                                            if (status === 'succeeded') {
                                                                                                navigate('/login')
                                                                                            }
                                                                                            // if status === 'failed', do nothing — stay on page, error will show below
                                                                                        }, [status, navigate])


                                                                                option 2 - 

                                                                                    unwrap() with async/await (more explicit, no useEffect needed)

                                                                                        If signup is a createAsyncThunk, you can await it directly in the handler and only navigate on success:

                                                                                        javascript
                                                                                        const handleSubmit = async (e) => {
                                                                                        e.preventDefault()
                                                                                        try {
                                                                                            await dispatch(signup(signupData)).unwrap()
                                                                                            navigate('/login')   // only runs if the thunk succeeded
                                                                                        } catch (err) {
                                                                                            // error is already in Redux state via rejected case, so no need to do anything here
                                                                                            // but you could also do local error handling if you want
                                                                                        }
                                                                                        }

                                                                                        .unwrap() throws if the thunk was rejected, so the navigate call simply never executes on failure — the component just re-renders with status: 'failed' and error set, and your JSX shows the message.

                                                                                Which to use?
                                                                                    Option 2 is cleaner and more explicit — recommended if signup is a createAsyncThunk.
                                                                                    Option 1 is useful if you want the redirect to also react to state changes triggered elsewhere (e.g., another component dispatching the same action).

                                                                                Either way — the key fix is: don't call navigate() unconditionally right after dispatch() for an async action. Either await it and check success, or let a useEffect react to the resulting status.



                                                                                NOTE (imp.) - 
                                                                                            'unwrap()' is not a plain vanilla JavaScript function — 

                                                                                            it's a 'method provided by Redux Toolkit', specifically attached to the promise returned 
                                                                                            when you dispatch() a createAsyncThunk action.
            

                                                                            */

            // only runs if the thunk succeeded
            navigate('/login')   
        } 
        
        catch (err) {
            // error is already in Redux state via rejected case, so no need to do anything here
            // but you could also do local error handling if you want
        }

    }


    // Now use selectore for show message api res - 
    const { status, error, msg } = useSelector((state)=>state.auth);             // auth come form store


    return (
        <>
            <div className="flex min-h-screen items-center justify-center bg-gray-100">

                <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-lg">

                    <h2 className="mb-6 text-center text-3xl font-bold">
                    Create Account
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="mb-2 block font-medium">
                        Name
                        </label>

                        <input
                        type="text"
                        name="name"
                        value={signupData.name}
                        onChange={handleChange}
                        placeholder="Enter name"
                        className="w-full rounded-lg border p-3 outline-none focus:border-indigo-500"
                        required
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-medium">
                        Email
                        </label>

                        <input
                        type="email"
                        name="email"
                        value={signupData.email}
                        onChange={handleChange}
                        placeholder="Enter email"
                        className="w-full rounded-lg border p-3 outline-none focus:border-indigo-500"
                        required
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-medium">
                        Password
                        </label>

                        <input
                        type="password"
                        name="password"
                        value={signupData.password}
                        onChange={handleChange}
                        placeholder="Enter password"
                        className="w-full rounded-lg border p-3 outline-none focus:border-indigo-500"
                        required
                        />
                    </div>

                    {/* <button
                        className="w-full rounded-lg bg-green-600 py-3 font-semibold text-white hover:bg-green-700"
                    >
                        Sign Up
                    </button> */}

                     {/* Loading */}
                        {status === "loading" && (
                            <div className="mb-4 rounded bg-blue-100 p-3 text-blue-700">
                                Logging in...
                            </div>
                        )}

                        {/* Success */}
                        {status === "successed" && (
                            <div className="mb-4 rounded bg-green-100 p-3 text-green-700">
                                {msg}
                            </div>
                        )}

                        {/* Error */}
                        {status === "failed" && (
                            <div className="mb-4 rounded bg-red-100 p-3 text-red-700">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={status === "loading"}
                            className="w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-gray-400"
                        >
                            {status === "loading" ? "signing ..." : "Sign Up"}
                        </button>

                    </form>

                </div>

                </div>
        </>
    )
} 