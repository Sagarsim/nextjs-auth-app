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
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl">Reset Password</h1>
      <hr />
      <input
        className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
        type="password"
        id="password"
        placeholder="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <input
        className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
        type="password"
        id="confirmpassword"
        placeholder="confirm password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />
      <button
        onClick={onResetPassword}
        className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 cursor-pointer"
        disabled={buttonDisabled}
      >
        Reset Password
      </button>
      {message && <p>{message}</p>}
      <Link href="/login">Login</Link>
    </div>
  );
}
