/*
 * Author: Yassine Ouzzi (000987422)
 * Date: December 8, 2026
 * Description:
 * This component is the log in and sign up form.
 * Inputs: an email and a password typed by the visitor.
 * Processing: Zod checks both fields, then Supabase Auth checks the account.
 * One form has two buttons, and each button calls a different function.
 * Output: a logged-in session, or a message on the page.
 * Updated December 9, 2026: signing up no longer logs the person in.
 */

"use client";

import { useContext, useState } from "react";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthContext } from "@/components/AuthProvider";
import { supabase } from "@/lib/supabase";
import { LoginInput, loginSchema } from "@/schemas/login";

const LoginForm = () => {
  const { session, isAdmin, loading } = useContext(AuthContext);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");
  const {
    register,
    handleSubmit,
    resetField,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });

  // Log in to an account that exists
  const onLogIn: SubmitHandler<LoginInput> = async (data) => {
    setMessage("");
    setSuccess("");
    const { error } = await supabase.auth.signInWithPassword(data);

    if (error) {
      setMessage(error.message);
    }
  };

  // Make a new account, then ask the person to log in with it
  const onSignUp: SubmitHandler<LoginInput> = async (formData) => {
    setMessage("");
    setSuccess("");
    const { data, error } = await supabase.auth.signUp(formData);

    if (error) {
      setMessage(error.message);
      return;
    }

    // Supabase logs new accounts in right away, so log out again
    if (data.session) {
      await supabase.auth.signOut();
    }

    resetField("password");
    setSuccess("Account created. Enter your password again and press Log in.");
  };

  // While signing up, keep showing the form instead of the brief login
  if (loading && !isSubmitting) {
    return <p>Loading...</p>;
  }

  // Already logged in: show where to go next
  if (session && !isSubmitting) {
    return (
      <div className="space-y-4">
        <p>You are logged in as {session.user.email}</p>
        <div className="flex flex-wrap gap-4 font-semibold text-[#65734B] underline">
          <Link href="/animals">Browse animals</Link>
          <Link href="/favorites">My favorites</Link>
          {isAdmin && <Link href="/admin">Admin dashboard</Link>}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onLogIn)} className="space-y-5">
      {/* Email */}
      <div>
        <label htmlFor="email" className="block font-semibold mb-2">Email</label>
        <input id="email" type="email" autoComplete="email" {...register("email")}
          className="w-full px-4 py-3 bg-white border border-[#A3AD85] rounded-lg" />
        {errors.email && <p className="text-red-700 mt-1">{errors.email.message}</p>}
      </div>

      {/* Password */}
      <div>
        <label htmlFor="password" className="block font-semibold mb-2">Password</label>
        <input id="password" type="password" {...register("password")}
          className="w-full px-4 py-3 bg-white border border-[#A3AD85] rounded-lg" />
        {errors.password && <p className="text-red-700 mt-1">{errors.password.message}</p>}
      </div>

      {message && <p role="alert" className="text-red-700">{message}</p>}
      {success && <p role="status" className="text-green-800">{success}</p>}

      {/* Two buttons, one form */}
      <div className="flex gap-4">
        <button type="submit" disabled={isSubmitting}
          className="bg-[#65734B] text-white px-6 py-3 rounded-lg hover:bg-[#53603D] transition disabled:opacity-50">
          Log in
        </button>
        <button type="button" disabled={isSubmitting} onClick={handleSubmit(onSignUp)}
          className="bg-[#D5DCC4] px-6 py-3 rounded-lg hover:bg-[#A3AD85] transition disabled:opacity-50">
          Sign up
        </button>
      </div>
    </form>
  );
};

export default LoginForm;
