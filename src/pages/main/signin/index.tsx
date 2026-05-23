import { NavLink, useNavigate } from "react-router-dom";
import type { User } from "../../../helpers/types";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Http } from "../../../config/api";
import { useState } from "react";

type AuthUser = Pick<User, "username" | "password">;

export const Signin = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthUser>();

  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin: SubmitHandler<AuthUser> = (data) => {
    Http.post<{ token: string }>("/auth/signin", data)
      .then((res) => {
        localStorage.setItem("token", res.data.token);
        navigate("/profile");
      })
      .catch((err) => {
        if (err.isAxiosError) {
          setError(err.response?.data?.message || "An error occurred");
        }
      });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#f5e6dc] via-[#e7d2c4] to-[#1b1715] px-4 py-10 dark:from-[#151210] dark:via-[#1f1a17] dark:to-black">
      
      <div className="w-full max-w-md rounded-[32px] border border-[#d7b8a5]/40 bg-[#fffaf7]/80 p-8 shadow-2xl backdrop-blur-xl dark:border-[#5f4a3d]/40 dark:bg-[#1e1916]/85">
        
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-[#6d4c3d] dark:text-[#f2d7c5]">
            Welcome Back
          </h1>

          <p className="mt-3 text-sm text-[#8f6f5d] dark:text-[#c9ab99]">
            It's free and always will be.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(handleLogin)}
          className="space-y-6"
        >
          <div>
            {error && (
              <p className="mb-2 rounded-xl bg-red-500/10 px-3 py-2 text-sm font-medium text-red-500">
                {error}
              </p>
            )}

            {errors.username && (
              <p className="mb-2 text-sm font-semibold text-red-500">
                {errors.username.message}
              </p>
            )}

            {errors.password && (
              <p className="mb-2 text-sm font-semibold text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#6d4c3d] dark:text-[#f2d7c5]">
              Username
            </label>

            <input
              type="text"
              placeholder="Enter your username"
              {...register("username", {
                required: "Username is required",
              })}
              className="w-full rounded-2xl border border-[#d7b8a5] bg-[#fffdfb] px-4 py-3 text-[#5a4032] placeholder:text-[#b3917c] outline-none transition-all duration-300 focus:border-[#9f7357] focus:ring-4 focus:ring-[#d7b8a5]/30 dark:border-[#5c4639] dark:bg-[#2a231f] dark:text-[#f5e7dc] dark:placeholder:text-[#a88b7b] dark:focus:border-[#d7b8a5]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#6d4c3d] dark:text-[#f2d7c5]">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              {...register("password", {
                required: "Password is required",
              })}
              className="w-full rounded-2xl border border-[#d7b8a5] bg-[#fffdfb] px-4 py-3 text-[#5a4032] placeholder:text-[#b3917c] outline-none transition-all duration-300 focus:border-[#9f7357] focus:ring-4 focus:ring-[#d7b8a5]/30 dark:border-[#5c4639] dark:bg-[#2a231f] dark:text-[#f5e7dc] dark:placeholder:text-[#a88b7b] dark:focus:border-[#d7b8a5]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-[#a67c63] py-3 text-lg font-bold text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:bg-[#8d654f] active:scale-95 dark:bg-[#d7b8a5] dark:text-black dark:hover:bg-[#e6c7b3]"
          >
            Sign In
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#6d4c3d] dark:text-[#d8b8a6]">
          Don’t have an account?
          <NavLink
            to="/signup"
            className="ml-1 cursor-pointer font-semibold text-[#8d654f] transition hover:underline dark:text-[#f2d7c5]"
          >
            Sign Up
          </NavLink>
        </p>
      </div>
    </div>
  );
};