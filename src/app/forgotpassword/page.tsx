"use client";

import React, { useState } from "react";
import axios from "axios";
import Link from "next/link";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const isDisabled = email.length === 0;

  const onForgotPassword = async () => {
    try {
      const resp = await axios.post("/api/users/forgotpassword", { email });
      if (resp.data.success) {
        console.log(resp.data.message);
      }
      setMessage("Reset password link sent.");
    } catch (error: any) {
      setMessage("Forgot passowrd failed");
      console.log("Forgot password error: ", error.response.data);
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
              <path d="M2 18v3h3l9-9" />
              <path d="M15.5 12.5a5.5 5.5 0 1 0-4-4L2 18" />
              <path d="m6 14 4 4" />
            </svg>
          </div>
        </div>

        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
            Forgot password?
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-gray-500">
            Enter your email address and we'll send you a link to reset your
            password.
          </p>
        </div>

        <div className="space-y-5">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Email address
            </label>

            <input
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-all focus:border-gray-500 focus:ring-2 focus:ring-gray-100"
              type="email"
              id="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Reset Button */}
          <button
            onClick={onForgotPassword}
            disabled={isDisabled}
            className="flex w-full cursor-pointer items-center justify-center rounded-lg bg-gray-900 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800 focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Send reset link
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
