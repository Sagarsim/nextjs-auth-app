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
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl">Forgot Password</h1>
      <hr />
      <input
        className="mt-2 p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
        type="text"
        id="email"
        placeholder="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button
        onClick={onForgotPassword}
        className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 cursor-pointer"
        disabled={isDisabled}
      >
        Send Reset Link
      </button>
      {message && <p>{message}</p>}
      <Link href="/login">Go to login</Link>
    </div>
  );
}
