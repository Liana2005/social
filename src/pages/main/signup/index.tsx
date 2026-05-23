import {   NavLink, useNavigate } from "react-router-dom";
import type { User } from "../../../helpers/types";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Http } from "../../../config/api";
import axios from "axios";
import { useState } from "react";

export const Signup = () => {
    const { register, handleSubmit, formState: { errors } } = useForm<User>();
    const[error,setError] = useState<string|null>(null);
    const navigate = useNavigate();
    const handleSignup :SubmitHandler<User>= (data) => {
       Http
       .post('/auth/signup',data)
       .then(()=>{
        navigate('/signin');
       }).catch((err)=>{
         if(axios.isAxiosError(err)){
             let response = err.response?.data as {message:string};
                setError(response.message);
         }
       })
    };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 px-4">
      
      <div className="w-full max-w-md rounded-3xl border border-white/30 bg-white/20 p-8 shadow-2xl backdrop-blur-lg">
        
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold text-white">
            Create Account
          </h1>

          <p className="mt-3 text-sm text-white/80">
            Join us today and start your journey.
          </p>
        </div>

        <form onSubmit={handleSubmit(handleSignup)} className="space-y-5">
            <div>
                {error && <p className="mb-2 text-sm font-semibold text-red-500">{error}</p>}
            {errors.firstName && <p className="mb-2 text-sm font-semibold text-red-500">{errors.firstName.message}</p>}
            {errors.lastName && <p className="mb-2 text-sm font-semibold text-red-500">{errors.lastName.message}</p>}
            {errors.username && <p className="mb-2 text-sm font-semibold text-red-500">{errors.username.message}</p>}
            {errors.password && <p className="mb-2 text-sm font-semibold text-red-500">{errors.password.message}</p>}
            </div>
          
          <div>
            <label className="mb-2 block text-sm font-semibold text-white">
              first Name
            </label>
            <input
              type="text"
              placeholder="Enter your first name"
              {...register("firstName", { required: "First name is required" })}
              className="w-full rounded-2xl border border-white/30 bg-white/20 px-4 py-3 text-white placeholder:text-white/60 outline-none transition duration-300 focus:border-white focus:bg-white/30"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-white">
              last Name
            </label>
            <input
              type="text"
              placeholder="Enter your last name"
              {...register("lastName", { required: "Last name is required" })}
              className="w-full rounded-2xl border border-white/30 bg-white/20 px-4 py-3 text-white placeholder:text-white/60 outline-none transition duration-300 focus:border-white focus:bg-white/30"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-white">
              Username
            </label>
            <input
              type="text"
              placeholder="Choose a username"
              {...register("username", { required: "Username is required" })}
              className="w-full rounded-2xl border border-white/30 bg-white/20 px-4 py-3 text-white placeholder:text-white/60 outline-none transition duration-300 focus:border-white focus:bg-white/30"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-white">
              Password
            </label>
            <input
              type="password"
              placeholder="Create a password"
                {...register("password", { required: "Password is required", minLength: { value: 6, message: "Password must be at least 6 characters" } })}
              className="w-full rounded-2xl border border-white/30 bg-white/20 px-4 py-3 text-white placeholder:text-white/60 outline-none transition duration-300 focus:border-white focus:bg-white/30"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-white py-3 text-lg font-bold text-purple-600 shadow-lg transition duration-300 hover:scale-105 hover:bg-purple-100"
          >
            Sign Up
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-white/80">
          Already have an account?
          <NavLink
            to="/signin"
            className="ml-1 font-semibold text-white hover:underline"
          >
            Sign In
          </NavLink>
        </p>
      </div>
    </div>
  );
};