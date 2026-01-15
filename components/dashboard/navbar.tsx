"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { signOutUser } from "@/server/users";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const closeMenu = () => setOpen(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await signOutUser();
      closeMenu();
      router.push("/sign-in");
    } catch (err) {
      console.error("Logout failed:", err);
      setLoading(false);
    }
  };

  return (
    <nav className="bg-white w-full px-5 pt-3 relative">
      <div className="flex items-center justify-between">
        <Link href="/" onClick={closeMenu}>
          <Image
            src="/project-logo.png"
            alt="Logo"
            width={31}
            height={31}
          />
        </Link>

        <button
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
          className="focus:outline-none"
        >
          {open ? (
            <X className="w-7 h-7 text-gray-800 transition-transform duration-200 rotate-90" />
          ) : (
            <Image
              src="/jam_menu.png" 
              alt="Open menu"
              width={32}
              height={32}
            />
          )}
        </button>
      </div>


      {open && (
        <ul className="mt-4 space-y-4 border-t pt-4 h-screen bg-white">
          <li>
            <Link
              href="/dashboard"
              onClick={closeMenu}
              className="block text-gray-700 hover:text-black"
            >
              Dashboard
            </Link>
          </li>

          <li>
            <Link
              href="#"
              onClick={closeMenu}
              className="block text-gray-700 hover:text-black"
            >
              Profile
            </Link>
          </li>

          <li>
            <Link
              href="#"
              onClick={closeMenu}
              className="block text-gray-700 hover:text-black"
            >
              Settings
            </Link>
          </li>

          <li>
            <button
              onClick={handleLogout}
              disabled={loading}
              className="text-left text-gray-700 hover:text-black disabled:opacity-50"
            >
              {loading ? "Logging out..." : "Logout"}
            </button>
          </li>
        </ul>
      )}
    </nav>
  );
}
