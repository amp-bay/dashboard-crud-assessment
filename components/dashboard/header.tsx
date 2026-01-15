"use client";

import { Plus } from "lucide-react";

type Props = {
  user: {
    name?: string | null;
    email?: string | null;
  };
};

export default function Header({ user }: Props) {
  return (
    <header className="flex items-center justify-between bg-white border-b border-gray-200 px-4 min-[901px]:px-6 h-14 min-[901px]:h-17.5">
      
  
      <div className="flex items-center gap-3">

        <div className="hidden min-[901px]:flex w-10 h-10 rounded-lg items-center justify-center">
          <img src="/meun-drawer.svg" alt="menu" className="w-8 h-6" />
        </div>

        <span className="font-plus-jakarta-sans font-medium text-base min-[901px]:text-[19px] text-black">
          Dashboard
        </span>
      </div>

      <button className="flex items-center gap-1.5 border border-[#333333] rounded px-3 py-2 min-[901px]:px-2.75 min-[901px]:py-4 hover:bg-gray-50 transition">
        <Plus className="w-4 h-4 min-[901px]:w-5 min-[901px]:h-5 text-gray-600" />
        <span className="font-plus-jakarta-sans font-semibold text-xs min-[901px]:text-sm text-[#454545]">
          Add Product
        </span>
      </button>

      <div className="hidden min-[901px]:flex items-center gap-4">

        <div className="relative">
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <img src="/alarm.svg" alt="Notifications" className="w-9 h-9" />
          </button>
          <span className="absolute top-1.5 -right-0.5 w-4 h-4 bg-[#333333] rounded-full flex items-center justify-center text-[10px] font-semibold text-white">
            2
          </span>
        </div>


        <div className="flex items-center gap-3">
          <div className="relative w-8 h-8 bg-emerald-200 rounded-full flex items-center justify-center text-white font-semibold text-sm">
            AA
            <span className="absolute bottom-5 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white" />
          </div>

          <div className="flex flex-col pr-10.5">
            <span className="text-sm font-semibold text-gray-900">
              {user?.name ?? user?.email}
            </span>
            <span className="text-xs text-gray-500">
              Portfolio Managers
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
