"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function NavBar() {
  const { data: session } = useSession();

  return (
    <nav className="navbar text-gray-200 font-bold bg-gray-400 border rounded p-2 flex items-center justify-between w-full">
      <Link href="/">Home</Link>
      <div className="flex items-center gap-4">
        <Link href="/blogs">Blogs</Link>
        <Link href="/users">Users</Link>
        {session ? (
          <>
            <Link href="/blogs/new">Create new</Link>
            <Link href="/me">Me</Link>
            <button className="bg-gray-500" onClick={() => signOut()}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login">Login</Link>
            <Link href="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
