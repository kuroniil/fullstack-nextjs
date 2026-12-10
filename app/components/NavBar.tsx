"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function NavBar() {
  const { data: session } = useSession();

  return (
    <nav className="navbar text-gray-200 font-bold bg-gray-400 border rounded p-2 flex items-center justify-between w-full">
      <Link href="/">Home</Link>
      <div className="flex items-center gap-4">
        <Link href="/blogs">blogs</Link>
        <Link href="/users">users</Link>
        {session ? (
          <>
            <Link href="/blogs/new">Create new</Link>
            <Link href="/me">me</Link>
            <button className="bg-gray-500" onClick={() => signOut()}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login">login</Link>
            <Link href="/register">register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
