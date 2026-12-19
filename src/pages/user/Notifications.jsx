import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import api from "../../services/api";

export default function Notifications() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/notification")
      .then((res) => setItems(res.data?.data || res.data?.notifications || []))
      .catch(() => setError("Notifications load nahi ho paye. Backend jag raha hoga, thodi der mein dobara try karo."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="flex items-center gap-3 text-3xl font-black text-slate-900"><Bell className="text-blue-600" /> Notifications</h1>
      {loading && <p className="mt-8 text-slate-500">Loading...</p>}
      {error && <p className="mt-8 rounded-xl bg-red-50 p-4 text-red-600">{error}</p>}
      {!loading && !error && items.length === 0 && (
        <p className="mt-8 rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">Abhi koi notification nahi hai.</p>
      )}
      <div className="mt-8 space-y-3">
        {items.map((n) => (
          <div key={n._id} className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="font-bold text-slate-900">{n.title || "QuickFix"}</p>
            <p className="mt-1 text-slate-600">{n.message}</p>
            {n.createdAt && <p className="mt-2 text-xs text-slate-400">{new Date(n.createdAt).toLocaleString()}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
