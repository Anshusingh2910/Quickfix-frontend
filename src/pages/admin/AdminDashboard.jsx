import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { clearAuth } from "../../services/api";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [mechanics, setMechanics] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true); setError("");
    try {
      const [d, u, m] = await Promise.allSettled([
        api.get("/admin/dashboard"), api.get("/admin/users"), api.get("/admin/mechanics"),
      ]);
      if (d.status === "fulfilled") setStats(d.value.data?.data);
      if (u.status === "fulfilled") setUsers(u.value.data?.data || []);
      if (m.status === "fulfilled") setMechanics(m.value.data?.data || []);
      if (d.status === "rejected") setError("Dashboard load nahi hua. Dobara login karke try karo.");
    } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const setApproval = async (id, isApproved) => {
    try {
      await api.put(`/admin/mechanics/${id}/approve`, { isApproved });
      load();
    } catch {
      alert("Approve update fail ho gaya. Backend mein naya approve endpoint deploy hona chahiye.");
    }
  };

  const logout = () => { clearAuth(); navigate("/admin/login"); };

  const cards = stats ? [
    ["Total Users", stats.users], ["Total Mechanics", stats.mechanics?.total],
    ["Pending Mechanics", stats.mechanics?.pending], ["Approved Mechanics", stats.mechanics?.approved],
    ["Total Vehicles", stats.vehicles], ["Total Bookings", stats.bookings?.total],
    ["Pending Bookings", stats.bookings?.pending], ["Completed Bookings", stats.bookings?.completed],
  ] : [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-black text-slate-900">Admin Dashboard</h1>
        <button onClick={logout} className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 font-semibold text-slate-700">Logout</button>
      </div>
      {loading && <p className="mt-8 text-slate-500">Loading... backend jag raha ho toh thoda time lagega.</p>}
      {error && <p className="mt-8 rounded-xl bg-red-50 p-4 text-red-600">{error}</p>}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-sm font-semibold text-slate-500">{label}</p>
            <p className="mt-2 text-3xl font-black text-blue-600">{value ?? 0}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-12 text-xl font-black text-slate-900">Mechanics ({mechanics.length})</h2>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500"><tr>
            <th className="p-4">Name</th><th className="p-4">Email</th><th className="p-4">Status</th><th className="p-4">Action</th>
          </tr></thead>
          <tbody>
            {mechanics.map((m) => (
              <tr key={m._id} className="border-t border-slate-100">
                <td className="p-4 font-semibold text-slate-800">{m.user?.name || m.name || "-"}</td>
                <td className="p-4 text-slate-600">{m.user?.email || "-"}</td>
                <td className="p-4">{m.isApproved
                  ? <span className="rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-600">Approved</span>
                  : <span className="rounded-full bg-amber-50 px-3 py-1 font-semibold text-amber-600">Pending</span>}</td>
                <td className="p-4">
                  {m.isApproved
                    ? <button onClick={() => setApproval(m._id, false)} className="font-semibold text-red-600">Suspend</button>
                    : <button onClick={() => setApproval(m._id, true)} className="font-semibold text-blue-600">Approve</button>}
                </td>
              </tr>
            ))}
            {mechanics.length === 0 && <tr><td className="p-4 text-slate-500" colSpan="4">Koi mechanic nahi mila.</td></tr>}
          </tbody>
        </table>
      </div>

      <h2 className="mt-12 text-xl font-black text-slate-900">Users ({users.length})</h2>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500"><tr>
            <th className="p-4">Name</th><th className="p-4">Email</th><th className="p-4">Phone</th>
          </tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} className="border-t border-slate-100">
                <td className="p-4 font-semibold text-slate-800">{u.name}</td>
                <td className="p-4 text-slate-600">{u.email}</td>
                <td className="p-4 text-slate-600">{u.phone || "-"}</td>
              </tr>
            ))}
            {users.length === 0 && <tr><td className="p-4 text-slate-500" colSpan="3">Koi user nahi mila.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
