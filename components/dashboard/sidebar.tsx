"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signOutUser } from "@/server/users";

const navItems = [
  { icon: "/dashboard-logo.png", href: "/dashboard" },
  { icon: "/Product-logo.svg", href: "/dashboard/product" },
  { icon: "/Program-logo.svg", href: "/dashboard/program" },
  { icon: "/setting-logo.svg", href: "/dashboard/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [loading, setLoading] = useState(false);


  const handleLogout = async () => {
    setLoading(true);
    try {
      await signOutUser();
      router.push("/sign-in"); 
    } catch (err) {
      console.error("Logout failed:", err);
      setLoading(false);
    }
  };

  return (
    <aside className="w-20 bg-[#fff] border-r h-screen flex flex-col items-center">

      <div className="w-full h-17.5 flex items-center justify-center border-b mb-11 ">
        <Image src="/project-logo.png" alt="Logo" width={31} height={32} />
      </div>

      <div>
        <nav className="mt-4  bg-#fff">
          {navItems.map((item) => {
            const isActive =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={clsx(
                  "flex items-center justify-center rounded-lg p-3 transition mb-12",
                  isActive
                    ? "bg-gray-100"
                    : "hover:bg-gray-50"
                )}
              >
                <Image src={item.icon} alt="" width={19} height={19} />
              </Link>
            );
          })}
        </nav>

        <div className="w-full h-17.5 flex items-center justify-center mt-56">
          <button
            onClick={handleLogout}
            disabled={loading}
            className=" text-white rounded disabled:opacity-50 cursor-pointer flex flex-col items-center"
          >
            {loading ? "Logging out..." : "Logout"}
            <Image src="/logout-logo.svg" alt="LogOut Logo" width={20} height={20} />
          </button>
        
        </div>
      </div>

    </aside>
  );
}
