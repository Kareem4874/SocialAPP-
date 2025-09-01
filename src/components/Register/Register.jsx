import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

let RegisterSchema = z.object({
  name: z.string().nonempty("Name is Required...").min(3, "Name must be at least 3 characters long"),
  email: z.string().nonempty("Email is Required...").email("Invalid email address..."),
  password: z.string().nonempty("Password is Required...").min(6, "Password must be at least 6 characters long..."),
  rePassword: z.string().nonempty("Password is Required...").min(6, "Password must be at least 6 characters long..."),
  dateOfBirth: z.string().nonempty("Date of Birth is Required..."),
  gender: z.enum(["male", "female"])
});



export default function Register() {
  
  let { register, handleSubmit, formState: { errors , isSubmitting } ,setError} = useForm({
    resolver: zodResolver(RegisterSchema),
  })
  let navigate = useNavigate()

  z.refine((data)=> data.password === data.rePassword, {
    message: "Passwords don't match",
    path: ["rePassword"]
  })

  

  async function onSubmit(values){
    console.log(values)
    try{
      let {data} = await axios.post("https://linked-posts.routemisr.com/users/signup", values)
      console.log(data)
      if(data.message == "success"){
        navigate("/login")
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
        <h1 className="font-bold text-blue-700 text-center text-5xl">Register</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="flex flex-col space-y-2">
            <label className="label" htmlFor="name">
              <span className="label-text">Your Name</span>
            </label>
            <input type="text" id="name" placeholder="Your Name ..." className="input input-primary w-full" {...register("name")}/>
            {errors.name && <p className="text-red-500 font-style:italic">{errors.name.message}</p>}
          </div>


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


          <div className="flex flex-col space-y-2">
            <label className="label" htmlFor="rePassword">
              <span className="label-text">Confirm Password</span>
            </label>
            <input type="password" id="rePassword" placeholder="Confirm Password ..." className="input input-primary w-full" {...register("rePassword")}/>
            {errors.rePassword && <p className="text-red-500 font-style:italic">{errors.rePassword.message}</p>}
          </div>


          <div className="flex flex-col space-y-2">
            <label className="label" htmlFor="dateOfBirth">
              <span className="label-text">Date of Birth</span>
            </label>
            <input type="date" id="dateOfBirth" placeholder="Date of Birth ..." className="input input-primary w-full" {...register("dateOfBirth")}/>
            {errors.dateOfBirth && <p className="text-red-500 font-style:italic">{errors.dateOfBirth.message}</p>}
          </div>


          <div className="flex flex-col space-y-2">
            <label className="label">Gender</label>
            <div className="flex space-x-2">
              <input type="radio" id="male" name="gender" value="male" className="radio radio-primary" {...register("gender")}/>
              {errors.gender && <p className="text-red-500 font-style:italic">{errors.gender.message}</p>}
              <label htmlFor="male">Male</label>
              <input type="radio" id="female" name="gender" value="female" className="radio radio-primary" {...register("gender")}/>
              {errors.gender && <p className="text-red-500 font-style:italic">{errors.gender.message}</p>}
              <label htmlFor="female">Female</label>
            </div>
          </div>

          {errors.root && <p className="text-red-500" style={{ fontFamily: "'DynaPuff', system-ui" }}>{errors.root.message}</p>}
          
          <div className="flex justify-center">
            <button className="btn btn-primary py-6 px-6 text-xl" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Loading ..." : "Sign Up"}
            </button>
          </div>
        </form>
      </div>
    </div>
    </>
  )
}
