'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signInSocial, signUpUser } from '@/server/users'; 
import AuthLayout from '../Authlayout';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff } from 'lucide-react';

import Image from 'next/image';
import Link from 'next/link';

export default function SignUpAuthClient() {
  const router = useRouter();
  const [formData, setFormData] = useState({ name:'', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

 
  const hanfleGoogleSignIn =async()=>{
    const url =await signInSocial('google');
    if (url) window.location.href = url;
  }




  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
  
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
  
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }
  
    setIsLoading(true);
  
    try {
      await signUpUser(
        formData.email,
        formData.name,
        formData.password
      );
  
 
      router.push('/dashboard');
      router.refresh();
    } catch (err) {
      console.error(err);
  
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to create account. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };
  

  return (
    <AuthLayout>
      <div className="w-full max-w-md">

        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Image src="/logo.svg" alt="Logo" width={48} height={48} />
          </div>
          <h1 className="font-bold text-2xl text-[#333333] mb-2.5">
            Create an account
          </h1>
          <p className="font-dm-sans font-normal text-sm tracking-wide text-[#646d82]">
            Enter the requested credentials to create an account
          </p>

          <button
            type="button"
            onClick={hanfleGoogleSignIn}
            className="w-full flex items-center justify-center gap-3 mt-8 mb-7 border border-[#d1d9e1] rounded-[5px] px-3.5 py-3.5 hover:bg-gray-50 transition"
          >
            <Image src="/google-logo.svg" alt="Google" width={25} height={19} />
            <span className="font-plus-jakarta-sans font-semibold text-xs text-[#15191e]">
              Create account with Google
            </span>
          </button>


          <div className="flex items-center justify-center gap-6 mb-7">
            <div className="h-px w-[30%] bg-gray-300" />
            <span className="font-plus-jakarta-sans font-medium text-xs text-[#646d82]">
              or
            </span>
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
            <Label
              className="font-plus-jakarta-sans font-bold text-xs text-[#333333]"
              htmlFor="name"
            >
              FullName
            </Label>
            <Input
              id="name"
              type="name"
              placeholder="Input your email address here"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              disabled={isLoading}
              required
              className="border border-[#d1d9e1] rounded-[5px] px-3 py-3.5 w-full h-11.75 mt-2 focus:bg-transparent focus:outline-none"
            />
          </div>


          <div className='mb-4'>
            <Label
              className="font-plus-jakarta-sans font-bold text-xs text-[#333333]"
              htmlFor="email"
            >
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="Input your email address here"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              disabled={isLoading}
              required
              className="border border-[#d1d9e1] rounded-[5px] px-3 py-3.5 w-full h-11.75 mt-2 focus:bg-transparent focus:outline-none"
            />
          </div>


          <div className='mb-4'>
            <Label
              className="font-plus-jakarta-sans font-bold text-xs text-[#333333] py-0"
              htmlFor="password"
            >
              Password
            </Label>
            <div className="relative mt-2">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Input a strong password"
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
                className="absolute right-3 top-[60%] -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
              </button>
            </div>
          </div>


          <div className='mb-8'>
            <Label
              className="font-plus-jakarta-sans font-bold text-xs text-[#333333]"
              htmlFor="confirmPassword"
            >
              Confirm Password
            </Label>
            <div className="relative mt-2">
              <Input
                id="confirmPassword"
                type={showConfirm ? 'text' : 'password'}
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({ ...formData, confirmPassword: e.target.value })
                }
                disabled={isLoading}
                required
                className="border border-[#d1d9e1] rounded-[5px] px-3 py-3.5 w-full h-11.75 mt-2 pr-12 focus:bg-transparent focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-[55%] -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showConfirm ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
              </button>
            </div>
          </div>


          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-12 font-font10 font-medium text-sm text-white border border-[#333333] rounded-[5px] px-3 py-3.75 mb-3 cursor-pointer"
          >
            {isLoading ? 'Creating account...' : 'Create Account'}
          </Button>


          <div className="text-center text-sm">
            <span className="font-normal text-[13px] text-[#646d82]">
              Already have an account?{' '}
            </span>
            <Link href="/sign-in" className="font-medium text-[13px] text-[#333333]">
              Sign In
            </Link>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
}
