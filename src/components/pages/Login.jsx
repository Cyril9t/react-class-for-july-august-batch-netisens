import { useState } from "react";
import AuthLayout from "../../components/Auth/AuthLayout";
import AuthInput from "../../components/Auth/AuthInput";
import AuthButton from "../../components/Auth/AuthButton";
import AuthDivider from "../../components/Auth/AuthDivider";
import GoogleButton from "../../components/Auth/GoogleButton";

export default function Login({ onSwitch }) {
  

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Please enter your details to sign in."
      footer={
        <>
          Don't have an account?{" "}
          <button
            onClick={onSwitch}
            className="ml-1 text-white hover:text-white/70"
          >
            Sign up
          </button>
        </>
      }
    >
      <form className="space-y-4">

        <AuthInput
          type="email"
          name="email"
          placeholder="Enter your email address"
          
        />

        <div>
          <AuthInput
            type="password"
            name="password"
            placeholder="Password"
          
          />

          <div className="mt-2 text-right">
            <button
              type="button"
              className="text-xs text-white/45 transition
                hover:text-white"
            >
              Forgot password?
            </button>
          </div>
        </div>

        <div className="pt-1">
          <AuthButton>Sign in</AuthButton>
        </div>

        <AuthDivider />

        <GoogleButton />

      </form>
    </AuthLayout>
  );
}