import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import {Navigate} from "react-router-dom"

const Signup = () => {

    // const [user, setUser] = useState({
    //     uname: "",
    //     email: "",
    //     password:""

    // })

    // const handleChange = e => {
    //     const { name, value } = e.target
    //     setUser({
    //         ...user,
    //         [name]: value
    //     })   
    // }

    // const signup = () => {
    //     const { uname, email, password } = user
    //     if( uname && email && password){
    //         axios.post("http://localhost:3000/signup", user)
    //         .then( res => console.log(res))
    //     } else {
    //         alert("invalid input")
    //     }
    // }
    

    const [state, setState] = useState({
        uname: "",
        email: "",
        password: "",
        
    });
    // const navigate = useNavigate()
    const history = useHistory()

    const handleSubmit = (e) => {
        e.preventDefault();
        const { uname, email, password } = state;
        console.log(uname, email, password);
        fetch("http://localhost:3000/signup",{
            method: "POST",
            crossDomain:true,
            headers: {"Content-Type": 'application/json',
            Accept:"application.json",
            "Access-control-Allow-Origin":"*"
            },
            body: JSON.stringify({
                uname, email, password
            }),
        }).then((res) =>res.json())
    
        .then((data) => {
            console.log(data, "userRegister");
            toast.success("New User Created")

        }).then(
        history.push("/")

        )
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setState(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    return (
        <form >
            <div className={"flex w-full h-screen"}>
                <div className={"w-full flex items-center justify-center lg:w-1/2"}>
                    {/* {console.log("User", user)} */}
                    <div className='bg-white px-10 py-20 rounded-3xl border-2 border-gray-200'>
                        <h1 className='text-5xl font-semibold'>Register</h1>
                        <p className='font-medium text-lg text-gray-500 mt-4'>Welcome back! Please enter your details.</p>
                        <div className='mt-8'>
                            <div>
                                <label className='text-lg font-semibold'>Username</label>
                                <input
                                    type='text'
                                    // value={uname}
                                    name="uname"
                                    className='w-full border-2 border-gray-100 rounded-xl p-4 mt-1 bg-transparent'
                                    placeholder='Enter username'
                                    autoComplete="off"
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <label className='text-lg font-semibold'>Email</label>
                                <input
                                    type='text'
                                    // value={email}
                                    name="email"
                                    className='w-full border-2 border-gray-100 rounded-xl p-4 mt-1 bg-transparent'
                                    placeholder='Enter your email'
                                    onChange={handleChange}
                                    />
                            </div>
                            <div>
                                <label className='text-lg font-semibold'>Password</label>
                                <input
                                    // value={password}
                                    name="password"
                                    className='w-full border-2 border-gray-100 rounded-xl p-4 mt-1 bg-transparent'
                                    placeholder='Enter your password'
                                    type='password'
                                    onChange={handleChange}

                                />
                            </div>
                            <div className='mt-8 flex flex-col gap-y-4'>
                                <button type="submit" className='active:scale-[.98] active:duration-75 hover:scale-[1.01] ease-in-out transition-all py-3 rounded-xl bg-blue text-white text-lg font-bold' onClick={handleSubmit}>SignUp</button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="hidden relative lg:flex h-full w-1/2 items-center justify-center bg-gray-200">
                    <div className="w-60 h-60 bg-gradient-to-tr from-violet-500 to-blue-500 rounded-full animate-bounce" />
                    <div className='w-full h-1/2 absolute bottom-0 bg-white/10 backdrop-blur-lg'></div>
                </div>
            </div>
        </form>
    );
};

export default Signup;
