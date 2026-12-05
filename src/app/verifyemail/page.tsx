import { Suspense } from "react";
import VerifyEmail from "./VerifyEmail";

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <VerifyEmail />
    </Suspense>
  );
}
