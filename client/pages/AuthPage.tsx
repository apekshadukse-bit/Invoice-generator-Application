import React from "react";
import { SignupForm, LoginForm } from "./Auth";

export default function AuthPage() {
  const [showLogin, setShowLogin] = React.useState(true);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <div className="mb-6 flex gap-4">
        <button
          className={`px-4 py-2 rounded font-semibold ${showLogin ? 'bg-blue-600 text-white' : 'bg-white border'}`}
          onClick={() => setShowLogin(true)}
        >
          Login
        </button>
        <button
          className={`px-4 py-2 rounded font-semibold ${!showLogin ? 'bg-blue-600 text-white' : 'bg-white border'}`}
          onClick={() => setShowLogin(false)}
        >
          Sign Up
        </button>
      </div>
      {showLogin ? <LoginForm /> : <SignupForm />}
    </div>
  );
}
