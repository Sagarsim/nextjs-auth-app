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
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Verify Email</h1>
      <h2>{token ? token : "No token"}</h2>
      {isVerified && (
        <div>
          <h2 className="bg-green-500 rounded mt-2 p-2">Email Verified</h2>
          <Link href="/login">Login</Link>
        </div>
      )}
      {error && (
        <div>
          <h2 className="bg-red-500 rounded mt-2">Email Verification failed</h2>
        </div>
      )}
    </div>
  );
}
