"use client";

import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ProfilePage() {
  const router = useRouter();
  const [userData, setUserData] = useState("nothing");

  const onLogout = async () => {
    try {
      await axios.get("/api/users/logout");
      console.log("Logout successful");
      router.push("/login");
    } catch (error: any) {
      console.log("Logout failed: ", error.response.data.message);
    }
  };

  const getUserData = async () => {
    try {
      const resp = await axios.get("/api/users/me");
      console.log("user data: ", resp);
      setUserData(resp.data.data._id);
    } catch (error: any) {
      console.log("Get user failed: ", error.response.data.message);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        {/* Profile Icon */}
        <div className="mb-6 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
            <svg
              className="h-8 w-8 text-gray-900"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
            </svg>
          </div>
        </div>

        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
            Your profile
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-gray-500">
            View and manage your account information.
          </p>
        </div>

        {/* User Information */}
        <div className="mb-6 rounded-lg border border-gray-200 bg-gray-50 p-4">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-gray-500">
            User ID
          </p>

          {userData === "nothing" ? (
            <p className="text-sm text-gray-400">No user data loaded</p>
          ) : (
            <Link
              href={`/profile/${userData}`}
              className="break-all text-sm font-medium text-gray-900 hover:underline underline-offset-4"
            >
              {userData}
            </Link>
          )}
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          {/* Get User Data */}
          <button
            onClick={getUserData}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800 focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 7v5h-5" />
              <path d="M4 17v-5h5" />
              <path d="M6.1 8a7 7 0 0 1 11.5-2L20 12" />
              <path d="M4 12l2.4 6A7 7 0 0 0 18 16" />
            </svg>
            Get user data
          </button>

          {/* Logout */}
          <button
            onClick={onLogout}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:border-gray-300 hover:bg-gray-50 focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M10 17l5-5-5-5" />
              <path d="M15 12H3" />
              <path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" />
            </svg>
            Sign out
          </button>
        </div>

        {/* Footer */}
        <div className="mt-8 border-t border-gray-100 pt-6 text-center">
          <p className="text-xs text-gray-400">Next.js Auth App</p>
        </div>
      </div>
    </div>
  );
}
