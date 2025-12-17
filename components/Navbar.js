"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../lib/firebase";
import { useRouter } from "next/navigation";
import { useTheme } from "./ThemeProvider";


export default function Navbar() {
  const [user, setUser] = useState(null);
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();


  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/auth/login");
  };

  return (
    <nav className="bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 px-6 py-4 flex justify-between items-center">
      <Link href="/" className="font-semibold text-lg">
        StudyFlow
      </Link>

      <div className="flex gap-6 items-center">
        {user ? (
          <>
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/courses">Courses</Link>
            <Link href="/assignments">Assignments</Link>

            <button
              onClick={toggleTheme}
              className="px-3 py-1 text-sm rounded border border-neutral-300 dark:border-neutral-700"
            >
              {theme === "dark" ? "☀️" : "🌙 "}
            </button>

            <button
              onClick={handleLogout}
              className="text-red-600 hover:underline"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/auth/login">Login</Link>
            <Link href="/auth/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
