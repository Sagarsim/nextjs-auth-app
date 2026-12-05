"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import Link from "next/link";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  console.log("token", token);
  const buttonDisabled = !(
    password.length > 0 &&
    confirmPassword.length > 0 &&
    token.length > 0 &&
    password === confirmPassword
  );

  const onResetPassword = async () => {
    try {
      const resp = await axios.post("/api/users/resetpassword", {
        password,
        token,
      });
      if (resp.data.success) {
        console.log("Password reset successful");
        setMessage("Password reset successful");
      }
    } catch (error) {
      console.log("Reset password failed: ", error);
      setMessage("Password reset failed");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        {/* Icon */}
        <div className="mb-6 flex justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gray-100">
            <svg
              className="h-7 w-7 text-gray-900"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              <circle cx="12" cy="16" r="1" />
              <path d="M12 17v2" />
            </svg>
          </div>
        </div>

        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
            Reset password
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-gray-500">
            Create a new password to secure your account.
          </p>
        </div>

        <div className="space-y-5">
          {/* New Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              New password
            </label>

            <input
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-all focus:border-gray-500 focus:ring-2 focus:ring-gray-100"
              type="password"
              id="password"
              autoComplete="new-password"
              placeholder="Enter your new password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="confirmpassword"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Confirm password
            </label>

            <input
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-all focus:border-gray-500 focus:ring-2 focus:ring-gray-100"
              type="password"
              id="confirmpassword"
              autoComplete="new-password"
              placeholder="Confirm your new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          {/* Reset Password Button */}
          <button
            onClick={onResetPassword}
            disabled={buttonDisabled}
            className="flex w-full cursor-pointer items-center justify-center rounded-lg bg-gray-900 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800 focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Reset password
          </button>

          {/* Response Message */}
          {message && (
            <div
              role="status"
              className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-3"
            >
              <p className="text-center text-sm leading-relaxed text-gray-600">
                {message}
              </p>
            </div>
          )}
        </div>

        {/* Back to Login */}
        <div className="mt-6 text-center">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-gray-900"
          >
            <span aria-hidden="true">&larr;</span>
            Back to login
          </Link>
        </div>
      </div>
    </div>
  );
}
