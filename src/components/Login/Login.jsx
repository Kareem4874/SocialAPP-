import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { TokenContext } from '../../Context/TokenContext'
import { useContext } from 'react'

let LoginSchema = z.object({
  email: z.string().nonempty("Email is Required...").email("Invalid email address..."),
  password: z.string().nonempty("Password is Required...").min(6, "Password must be at least 6 characters long..."),
});

export default function Login() {
  const { token , setToken } = useContext(TokenContext);
  
  let { register, handleSubmit, formState: { errors , isSubmitting } ,setError} = useForm({
    resolver: zodResolver(LoginSchema),
  })
  let navigate = useNavigate();

  async function onSubmit(values){
    console.log(values)
    try{
      let {data} = await axios.post("https://linked-posts.routemisr.com/users/signin", values)
      console.log(data)
      if(data.message == "success"){
        localStorage.setItem("userToken", data.token)
        setToken(data.token)
        navigate("/")
      }
    }
    catch(error){
      console.log(error.response.data.error)
      setError("root", {message: error.response.data.error})
    }
  }


  return (
    <>
    <div className="card w-1/2 mx-auto shadow-xl p-6">
      <div className="card-content">
        <h1 className="font-bold text-blue-700 text-center text-5xl">Login</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="flex flex-col space-y-2">
            <label className="label" htmlFor="email">
              <span className="label-text">Email</span>
            </label>
            <input type="email" id="email" placeholder="Email ..." className="input input-primary w-full" {...register("email")}/>
            {errors.email && <p className="text-red-500 font-style:italic">{errors.email.message}</p>}
          </div>

          <div className="flex flex-col space-y-2">
            <label className="label" htmlFor="password">
              <span className="label-text">Password</span>
            </label>
            <input type="password" id="password" placeholder="Password ..." className="input input-primary w-full" {...register("password")}/>
            {errors.password && <p className="text-red-500 font-style:italic">{errors.password.message}</p>}
          </div>

          {errors.root && <p className="text-red-500" style={{ fontFamily: "'DynaPuff', system-ui" }}>{errors.root.message}</p>}
          
          <div className="flex justify-center">
            <button className="btn btn-primary py-6 px-6 text-xl" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Loading ..." : "Login"}
            </button>
          </div>
        </form>
      </div>
    </div>
    </>
  )
}
