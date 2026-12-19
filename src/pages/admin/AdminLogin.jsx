import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError(""); setLoading(true);
    try {
      const res = await api.post("/admin/login", { email, password });
      const data = res.data?.data || res.data || {};
      const accessToken = data.accessToken || data.token;
      if (!accessToken) throw new Error("Token nahi mila");
      localStorage.setItem("accessToken", accessToken);
      if (data.refreshToken) localStorage.setItem("refreshToken", data.refreshToken);
      localStorage.setItem("authRole", "admin");
      if (data.user || data.admin) localStorage.setItem("authUser", JSON.stringify(data.user || data.admin));
      window.dispatchEvent(new Event("authChanged"));
      navigate("/admin/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login fail ho gaya. Email/password check karo, backend jag raha ho toh 30 second ruk kar try karo.");
    } finally { setLoading(false); }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <form onSubmit={submit} className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-black text-slate-900">Admin Login</h1>
        <p className="mt-1 text-sm text-slate-500">QuickFix admin panel</p>
        {error && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-600">{error}</p>}
        <label className="mt-6 block text-sm font-semibold text-slate-700">Email</label>
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Admin email"
          className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" />
        <label className="mt-4 block text-sm font-semibold text-slate-700">Password</label>
        <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password"
          className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" />
        <button disabled={loading} className="mt-6 w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white hover:bg-blue-700 disabled:opacity-60">
          {loading ? "Login ho raha hai..." : "Sign In"}
        </button>
      </form>
    </div>
  );
}
