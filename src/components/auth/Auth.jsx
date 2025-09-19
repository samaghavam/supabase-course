import { useState } from "react";
import InputField from "../shared/InputField";
import AuthToggle from "./AuthToggle";
export const AuthForm = () => {
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <div className="max-w-sm mx-auto mt-18 p-6 bg-white rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold text-center mb-6">
        {isSignUp ? "Sign Up" : "Sign In"}
      </h2>

      <form className="space-y-4">
        <InputField type="email" placeholder="Email" />
        <InputField type="password" placeholder="Password" />
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white 
                     rounded-lg px-4 py-2 font-medium transition"
        >
          {isSignUp ? "Sign Up" : "Sign In"}
        </button>
      </form>

      <AuthToggle isSignUp={isSignUp} onToggle={() => setIsSignUp(!isSignUp)} />
    </div>
  );
};
