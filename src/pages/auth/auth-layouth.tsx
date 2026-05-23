import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../helpers/hooks/useAuth";
export const AuthLayout = () => {
    const [user, setUser] = useAuth();
 
  return  (
    <div className="min-h-screen bg-gradient-to-br from-[#f5e6dc] via-[#e7d2c4] to-[#1b1715] px-4 py-6 dark:from-[#151210] dark:via-[#1f1a17] dark:to-black">
      
      <div className="mx-auto max-w-7xl">
        
        <nav className="mb-6 flex flex-wrap items-center justify-center gap-3 rounded-[28px] border border-[#d7b8a5]/40 bg-[#fffaf7]/80 p-5 shadow-2xl backdrop-blur-xl dark:border-[#5f4a3d]/40 dark:bg-[#1e1916]/85">
          
          <NavLink
            to={"/profile"}
            end
            className={({ isActive }) =>
              `rounded-2xl px-5 py-2 text-sm font-semibold transition-all duration-300 hover:scale-105 ${
                isActive
                  ? "bg-[#a67c63] text-white dark:bg-[#d7b8a5] dark:text-black"
                  : "bg-[#f3e4d8] text-[#6d4c3d] hover:bg-[#d7b8a5] dark:bg-[#2a231f] dark:text-[#f2d7c5] dark:hover:bg-[#3a302a]"
              }`
            }
          >
            Profile
          </NavLink>

          <NavLink
            to="/profile/posts"
            className={({ isActive }) =>
              `rounded-2xl px-5 py-2 text-sm font-semibold transition-all duration-300 hover:scale-105 ${
                isActive
                  ? "bg-[#a67c63] text-white dark:bg-[#d7b8a5] dark:text-black"
                  : "bg-[#f3e4d8] text-[#6d4c3d] hover:bg-[#d7b8a5] dark:bg-[#2a231f] dark:text-[#f2d7c5] dark:hover:bg-[#3a302a]"
              }`
            }
          >
            Posts
          </NavLink>

          <NavLink
            to="/profile/messages"
            className={({ isActive }) =>
              `rounded-2xl px-5 py-2 text-sm font-semibold transition-all duration-300 hover:scale-105 ${
                isActive
                  ? "bg-[#a67c63] text-white dark:bg-[#d7b8a5] dark:text-black"
                  : "bg-[#f3e4d8] text-[#6d4c3d] hover:bg-[#d7b8a5] dark:bg-[#2a231f] dark:text-[#f2d7c5] dark:hover:bg-[#3a302a]"
              }`
            }
          >
            Messages
          </NavLink>

          <NavLink
            to="/profile/followings"
            className={({ isActive }) =>
              `rounded-2xl px-5 py-2 text-sm font-semibold transition-all duration-300 hover:scale-105 ${
                isActive
                  ? "bg-[#a67c63] text-white dark:bg-[#d7b8a5] dark:text-black"
                  : "bg-[#f3e4d8] text-[#6d4c3d] hover:bg-[#d7b8a5] dark:bg-[#2a231f] dark:text-[#f2d7c5] dark:hover:bg-[#3a302a]"
              }`
            }
          >
            Followings
          </NavLink>

          <NavLink
            to="/profile/settings"
            className={({ isActive }) =>
              `rounded-2xl px-5 py-2 text-sm font-semibold transition-all duration-300 hover:scale-105 ${
                isActive
                  ? "bg-[#a67c63] text-white dark:bg-[#d7b8a5] dark:text-black"
                  : "bg-[#f3e4d8] text-[#6d4c3d] hover:bg-[#d7b8a5] dark:bg-[#2a231f] dark:text-[#f2d7c5] dark:hover:bg-[#3a302a]"
              }`
            }
          >
            Settings
          </NavLink>

          <NavLink
            to="/profile/followers"
            className={({ isActive }) =>
              `rounded-2xl px-5 py-2 text-sm font-semibold transition-all duration-300 hover:scale-105 ${
                isActive
                  ? "bg-[#a67c63] text-white dark:bg-[#d7b8a5] dark:text-black"
                  : "bg-[#f3e4d8] text-[#6d4c3d] hover:bg-[#d7b8a5] dark:bg-[#2a231f] dark:text-[#f2d7c5] dark:hover:bg-[#3a302a]"
              }`
            }
          >
            Followers
          </NavLink>

    <button
  className="rounded-2xl bg-[#d8b8a6] px-5 py-2 text-sm font-bold text-[#5a4032] shadow-lg transition-all duration-300 hover:scale-105 hover:bg-[#cfa892] dark:bg-[#b8947f] dark:text-white dark:hover:bg-[#c7a18b]"
>
  Logout
</button>
        </nav>

        <div className="rounded-[28px] border border-[#d7b8a5]/40 bg-[#fffaf7]/80 p-6 shadow-2xl backdrop-blur-xl dark:border-[#5f4a3d]/40 dark:bg-[#1e1916]/85">
          <Outlet context ={{user,setUser}} />
        </div>
      </div>
    </div>
  );
};