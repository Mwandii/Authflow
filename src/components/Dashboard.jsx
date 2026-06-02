import { useNavigate } from "react-router-dom";
import { userAuth } from "../Context/AuthContext";

function Dashboard() {
  const { session, signOut } = userAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-blue-900 to-slate-950 text-white">

      {/* Navbar */}
      <div className="border-b border-white/10 backdrop-blur-md bg-black/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

          <h1 className="font-bold text-xl tracking-wide">
            AuthFlow
          </h1>

          <button
            onClick={handleSignOut}
            className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition"
          >
            Sign Out
          </button>

        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto p-6">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold">
            Dashboard
          </h1>

          <p className="text-slate-400 mt-1">
            Protected route accessible only to authenticated users
          </p>
        </div>

        {/* Account Overview */}
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-l p-6 mb-6">
          <h2 className="text-2xl font-semibold">
            Account Overview
          </h2>

          <p className="text-slate-400 mt-2">
            Current authenticated user
          </p>

          <p className="text-blue-400 font-medium mt-3">
            {session?.user?.email}
          </p>
        </div>

        {/* System Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">

          <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-l p-6">
            <p className="text-slate-400 text-sm">
              Authentication Provider
            </p>
            <h3 className="text-xl font-semibold mt-2">
              Supabase
            </h3>
          </div>

          <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-l p-6">
            <p className="text-slate-400 text-sm">
              Session Status
            </p>
            <h3 className="text-xl font-semibold mt-2 text-green-400">
              Active
            </h3>
          </div>

          <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-l p-6">
            <p className="text-slate-400 text-sm">
              Route Protection
            </p>
            <h3 className="text-xl font-semibold mt-2">
              Enabled
            </h3>
          </div>

        </div>

        {/* Auth Flow Section */}
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-l p-6">

          <h2 className="text-2xl font-semibold mb-4">
            Authentication Flow
          </h2>

          <div className="space-y-3">

            <div className="bg-white/5 p-4 rounded-l border border-white/10">
              User account created via Supabase authentication system.
            </div>

            <div className="bg-white/5 p-4 rounded-l border border-white/10">
              Session stored and accessed through React Context API.
            </div>

            <div className="bg-white/5 p-4 rounded-l border border-white/10">
              Protected route successfully renders after authentication check.
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Dashboard;