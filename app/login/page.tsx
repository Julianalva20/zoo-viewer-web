/*
 * Author: Yassine Ouzzi (000987422)
 * Date: December 8, 2026
 * Description:
 * This page shows the login form at /login.
 * Inputs: none, the form component collects the email and password.
 * Processing: the page is a Server Component that only sets the layout.
 * All of the login logic lives in the LoginForm client component.
 * Output: the page heading and the form.
 */

import LoginForm from "@/components/LoginForm";

const LoginPage = () => {
  return (
    <section className="max-w-md mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-8">Log in or sign up</h1>
      <LoginForm />
    </section>
  );
};

export default LoginPage;
