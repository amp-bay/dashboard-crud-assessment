'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signInSocial,signInUser } from '@/server/users'; 
import AuthLayout from '../Authlayout';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff } from 'lucide-react';

import Image from 'next/image';
import Link from 'next/link';


export default function SignInAuthClient() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);


  const handleGoogleSignIn = async () => {
    try {
      const url = await signInSocial('google');
      if (url) window.location.href = url;
    } catch (err) {
      console.error(err);
      setError('Failed to sign in with Google.');
    }
  };


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      await signInUser(formData.email, formData.password);


      router.push('/dashboard');
      router.refresh();
    } catch (err) {
      console.error(err);

      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Invalid email or password.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-md ">

        <div className="text-center mb-8">
          <div className=" w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className=" text-white font-bold text-xl">
              <Image src="/logo.svg" alt="Logo" width={48} height={48} />

            </span>
          </div>
          <h1 className=" font-bold text-2xl text-center text-[#333333] mb-2.5">
            Welcome back to FoodCS
          </h1>
          <p className="font-dm-sans font-normal text-sm tracking-wide text-center text-[#646d82]">
            Enter your login credentials to continue
          </p>
          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center gap-3 mt-8 mb-7  border-[#d1d9e1] rounded-[5px] px-3 py-3  border  hover:bg-gray-50 transition"
          >

            <Image src="/google-logo.svg" alt="Google" width={25} height={19} />
            <span className='font-plus-jakarta-sans font-semibold text-xs text-[#15191e]'>Sign in with Google</span>
          </button>

       
          <div className="flex items-center justify-center gap-6 mb-7">
            <div className="h-px w-[30%] bg-gray-300" />
            <span className="font-plus-jakarta-sans font-medium text-xs text-[#646d82]">or Sign in with</span>
            <div className="h-px w-[30%] bg-gray-300" />
          </div>

        </div>


        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-4">
            {error}
          </div>
        )}


        <form onSubmit={handleSubmit} className="">

          <div className='mb-4'>
            <Label className='font-plus-jakarta-sans font-bold text-xs  text-[#333333]' htmlFor="email">Email address</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              disabled={isLoading}
              required
              className="border border-[#d1d9e1] rounded-[5px] px-3 py-3.5 w-full h-11.75 mt-2 active:bg-none focus:bg-transparent focus:outline-none"
            />
          </div>


          <div className='mb-4'>
            <Label className='font-plus-jakarta-sans font-bold text-xs  text-[#333333] ' htmlFor="password">Password</Label>
            <div className="relative ">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                disabled={isLoading}
                required
                className="border border-[#d1d9e1] rounded-[5px] px-3 py-3.5 w-full h-11.75 mt-2 pr-12 focus:bg-transparent focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[28%] -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />  }
              </button>
              <div className="flex justify-end mt-3">
                <Link
                  href="/forgot-password"
                  className="font-plus-jakarta-sans font-semibold text-xs text-[#333333] mb-8"
                >
                  Forgot password?
                </Link>
              </div>

            </div>
          </div>


          <Button type="submit" disabled={isLoading} className="w-full h-12 font-font10 font-medium text-sm text-white border border-[#333333] rounded-[5px] px-3 py-3.75 mb-3 cursor-pointer">
            {isLoading ? 'Signing in...' : 'Sign In'}
          </Button>


          <div className="text-center text-sm ">
            <span className=" font-normal text-[13px] text-[#646d82]">Don't have an account? </span>
            <a href="/sign-up" className="font-medium text-[13px] text-[#333333]">
            Create  an Account
            </a>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
}
