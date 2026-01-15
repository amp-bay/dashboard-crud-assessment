import { Plus } from "lucide-react";


export default function MobileHeader() {
    return (
        <header className=" flex justify-between items-center py-3 px-5 bg-white">
        <span className="font-plus-jakarta-sans font-semibold text-base min-[901px]:text-[20px] text-black">
            Dashboard
        </span>

        <button className="flex items-center gap-1.5 border border-[#333333] rounded px-2.5 py-4   hover:bg-gray-50 transition">
          <Plus className="w-5 h-5 min-[901px]:w-5  text-gray-600" />
          <span className="font-plus-jakarta-sans font-semibold text-xs min-[901px]:text-sm text-[#454545]">
            Add Product
          </span>
        </button>
      </header>
    );
}