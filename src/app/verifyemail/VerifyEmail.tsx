"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

export default function VerifyEmail() {
  const [isVerified, setIsVerified] = useState(false);
  const [error, setError] = useState(false);
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";

  useEffect(() => {
    const verifyEmail = async (token: any) => {
      try {
        const resp = await axios.post("/api/users/verifyemail", { token });
        if (resp.data.success) {
          setIsVerified(true);
          console.log("Email verified successfully");
        }
      } catch (error: any) {
        setError(true);
        console.log("Verify email failed: ", error.response.data);
      }
    };
    if (token.length > 0) {
      verifyEmail(token);
    }
  }, [token]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
        {/* Success State */}
        {isVerified ? (
          <>
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
              <svg
                className="h-8 w-8 text-green-600"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>

            <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
              Email verified
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-gray-500">
              Your email address has been successfully verified. You can now
              sign in to your account.
            </p>

            <Link
              href="/login"
              className="mt-8 flex w-full items-center justify-center rounded-lg bg-gray-900 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800"
            >
              Continue to login
            </Link>
          </>
        ) : /* Error State */
        error ? (
          <>
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
              <svg
                className="h-8 w-8 text-red-600"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="m15 9-6 6M9 9l6 6" />
              </svg>
            </div>

            <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
              Verification failed
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-gray-500">
              Your verification link may be invalid or expired. Please try
              again.
            </p>

            <Link
              href="/login"
              className="mt-8 flex w-full items-center justify-center rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
            >
              Back to login
            </Link>
          </>
        ) : /* Missing Token State */
        !token ? (
          <>
            <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
              Invalid link
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-gray-500">
              No verification token was found. Please check the verification
              link sent to your email.
            </p>

            <Link
              href="/"
              className="mt-8 flex w-full items-center justify-center rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
            >
              Back to home
            </Link>
          </>
        ) : (
          /* Default State */
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
            Verify your email
          </h1>
        )}
      </div>
    </div>
  );
}
