import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { userAuth } from "../Context/AuthContext";

function SignIn() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState('');

    const {session, signInNewUser} = userAuth();
    const navigate = useNavigate()
    console.log(session)

    const handleSignIn = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            const result = await signInNewUser(email, password);

            if (result.success) {
                navigate('/dashboard')
            }
        } catch (err) {
            setError("an error occured");
        } finally {
            setLoading(false)
        }
    }

  return (
    <form
  onSubmit={handleSignIn}
  className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-900 via-blue-900 to-slate-950 px-4"
>
  <div className="w-full max-w-md backdrop-blur-lg bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-8">

  <div className="flex justify-center mb-6">
  <div className="h-14 w-14 rounded-2xl bg-blue-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
    A
  </div>
</div>
    <div className="text-center mb-8">
      <h1 className="text-4xl font-bold text-white">
        Welcome Back
      </h1>

      <p className="text-slate-300 mt-2">
        Sign in to continue to your dashboard
      </p>

      <p className="text-slate-400 text-sm mt-4">
        Don't have an account?{" "}
        <Link
          to="/signUp"
          className="text-blue-400 hover:text-blue-300 transition"
        >
          Sign Up
        </Link>
      </p>
    </div>

    <div className="space-y-4">
      <input
        type="email"
        placeholder="Email Address"
        onChange={(e) => setEmail(e.target.value)}
        className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
        className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Signing In..." : "Sign In"}
      </button>

      {error && (
        <p className="text-red-400 text-center text-sm">
          {error}
        </p>
      )}
    </div>

  </div>
</form>
  );
}

export default SignIn;
