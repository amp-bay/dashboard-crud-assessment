'use client';

import AuthCarousel from './AuthCarousel';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className=" flex h-screen lg:px-24 bg-[#F8FAFC]  ">

      <div className="   hidden lg:block lg:w-[50%] my-5 rounded-2xl ">
        <AuthCarousel />
      </div>


      <div className="  flex w-full lg:w-[50%] items-center justify-center p-8 lg:py-23 lg:px-auto">
        {children}
      </div>
    </div>
  );
}
// border-5 border-red-400 
// border-5 border-green-400 

// border-5 border-yellow-400