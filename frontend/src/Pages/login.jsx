import React, { useState } from 'react'
import { Link } from 'react-router-dom'
// import { useNavigate } from 'react-router-dom';


const Login = () => {

  const [user, setUser] = useState({
    email: "",
    password:""

})

const handleChange = e => {
    const { name, value } = e.target
    setUser({
        ...user,
        [name]: value
    })   
}

  return (
    
    <form> 
      <div className={"flex w-full h-screen"}>
      <div className={"w-full flex items-center justify-center lg:w-1/2"}>
        {console.log(user)}
        <div className='bg-white px-10 py-20 rounded-3xl border-2 border-gray-200'>
          <h1 className='text-5xl font-semibold'>Login</h1>
          <p className='font-medium text-lg text-gray-500 mt-4'>Welcome back! Please enter your details.</p>
          <div className='mt-8'>

            <div>
              <label className='text-lg font-semibold'>Email</label>
              <input
                type='text'
                value={user.email}
                name="email"
                autoComplete='off'
                className='w-full border-2 border-gray-100 rounded-xl p-4 mt-1 bg-transparent'
                placeholder='Enter your email'
                onChange={handleChange}
               
                
              />
            </div>

            <div>
              <label className='text-lg font-semibold'>Password</label>
              <input
                value={user.password}
                name="password"
                className='w-full border-2 border-gray-100 rounded-xl p-4 mt-1 bg-transparent'
                placeholder='Enter your password'
                type='password'
                autoComplete="off"
                onChange={handleChange}

                
              />
            </div>

            <div className='mt-8 flex flex-col gap-y-4'>
              <button className='active:scale-[.98] active:duration-75 hover:scale-[1.01] ease-in-out transition-all py-3 rounded-xl bg-blue text-white text-lg font-bold'>Login</button>
            </div>

            <div className='mt-8 flex justify-center items-center'>
            <p className='font-semibold text-base'>Don't have an Account?</p>
            <Link to="/signup" className='text-blue text-base font-bold ml-2'>Sign Up</Link>
            </div>
          </div>
        </div>
      </div>


      <div className="hidden relative lg:flex h-full w-1/2 items-center justify-center bg-gray-200">
        <div className="w-60 h-60 bg-gradient-to-tr from-violet-500 to-blue-500 rounded-full animate-bounce"/>
        <div className='w-full h-1/2 absolute bottom-0 bg-white/10 backdrop-blur-lg'>

        </div>
      </div>
    </div>
    </form>
  )
}

export default Login