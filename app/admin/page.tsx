"use client";
import React, { useEffect } from 'react'
import DashboardLayout from './components/DashboardLayout'
import AdminDashboard from './dashboard/page'
import { useState } from "react";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { loginUser } from '../redux/features/auth/authThunk';
import { toast } from 'sonner';
import { Toaster } from '../components/ui/sonner';
import { useRouter } from "next/navigation";


const page = () => {
  const router = useRouter();
  const token = useAppSelector((state: any) => state.auth.token);
  const user = useAppSelector((state: any) => state.auth.user);
  
  useEffect(() => {
    if(token) {
      if(user?.role == "superadmin"){
        return router.replace("/admin/dashboard");
      }else {
        return router.replace("/admin/bookings");
      }
    }
  }, [token])
  
  return <AdminLoginPage />

}



export function AdminLoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch()
  const router = useRouter();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    const res = await dispatch(loginUser({
      email,
      password,
    }))
    if (res.type == "auth/loginUser/fulfilled") {
      toast.success(res?.payload?.message)
      setTimeout(() => {
        router.replace("/admin/dashboard");
      }, 100);
    } else {
      toast.error("Login failed")
    }
    setLoading(false);
  };

  return (
    <>
      <Toaster />
      <div className="min-h-screen bg-black text-white flex items-center justify-center px-4 relative overflow-hidden">

        {/* Background Glow */}
        <div className="absolute w-[500px] h-[500px] bg-violet-600/20 blur-3xl rounded-full top-[-150px] left-[-100px]" />
        <div className="absolute w-[400px] h-[400px] bg-purple-600/10 blur-3xl rounded-full bottom-[-100px] right-[-100px]" />

        <div className="w-full max-w-md relative z-10">
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl">

            {/* Logo */}
            <div className="flex items-center justify-center mb-6">
              <div className="bg-violet-600 p-3 rounded-2xl">
                <ShieldCheck size={32} />
              </div>
            </div>

            {/* Heading */}
            <h1 className="text-3xl text-center mb-2">
              User Login
            </h1>

            <p className="text-gray-400 text-center mb-8">
              Sign in to access the dashboard
            </p>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Email */}
              <div>
                <label className="block text-sm mb-2 text-gray-300">
                  Email Address
                </label>

                <input
                  onChange={(e) => {
                    setEmail(e.target.value)
                  }}
                  value={email}
                  type="email"
                  placeholder="admin@detailinglexicon.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-violet-600 transition"
                  required
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm mb-2 text-gray-300">
                  Password
                </label>

                <div className="relative">
                  <input
                    onChange={(e) => {
                      setPassword(e.target.value)
                    }}
                    value={password}
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-12 outline-none focus:border-violet-600 transition"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Remember */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-gray-400">
                  <input type="checkbox" className="accent-blue-500" />
                  Remember me
                </label>

                <button
                  type="button"
                  className="text-blue-400 hover:text-blue-300"
                >
                  Forgot Password?
                </button>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-violet-600 hover:bg-blue-700 transition py-3 rounded-xl font-semibold"
              >
                {loading ? "Signing In..." : "Login"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default page