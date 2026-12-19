import { Link, useParams } from "react-router-dom";
import { ArrowLeft, BadgeCheck, MapPin, Star, Wrench } from "lucide-react";

const mechanics = [
  { id: 1, name: "Ravi Sharma", specialty: "Engine Specialist", experience: "8+ Years Exp.", expertise: "Engine Repair, Overhauling, Diagnostics", rating: 4.8, reviews: 126, available: true, location: "Delhi" },
  { id: 2, name: "Amit Verma", specialty: "Electrical Expert", experience: "6+ Years Exp.", expertise: "Electrical Systems, Battery, Sensors", rating: 4.7, reviews: 96, available: true, location: "Delhi" },
  { id: 3, name: "Imran Khan", specialty: "Brake Specialist", experience: "7+ Years Exp.", expertise: "Brake Repair, ABS, Safety Systems", rating: 4.9, reviews: 114, available: true, location: "Delhi" },
  { id: 4, name: "Sandeep Yadav", specialty: "AC Specialist", experience: "5+ Years Exp.", expertise: "AC Repair, Gas Refill, Cooling Systems", rating: 4.6, reviews: 88, available: true, location: "Delhi" },
];

export default function MechanicProfile() {
  const { mechanicId } = useParams();
  const mechanic = mechanics.find((m) => String(m.id) === String(mechanicId));

  if (!mechanic) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-3xl font-black text-slate-900">Mechanic not found</h1>
        <p className="mt-3 text-slate-500">This mechanic profile does not exist.</p>
        <Link to="/mechanics" className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white">Back to Mechanics</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Link to="/mechanics" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
        <ArrowLeft size={16} /> Back to Mechanics
      </Link>
      <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="flex items-center gap-2 text-3xl font-black text-slate-900">
              {mechanic.name} <BadgeCheck className="text-blue-600" size={24} />
            </h1>
            <p className="mt-1 font-semibold text-blue-600">{mechanic.specialty}</p>
          </div>
          <span className="rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-emerald-600">
            {mechanic.available ? "Available" : "Busy"}
          </span>
        </div>
        <div className="mt-6 grid gap-4 text-slate-600 sm:grid-cols-2">
          <p className="flex items-center gap-2"><Star size={18} className="text-amber-500" /> {mechanic.rating} rating ({mechanic.reviews} reviews)</p>
          <p className="flex items-center gap-2"><Wrench size={18} className="text-blue-600" /> {mechanic.experience}</p>
          <p className="flex items-center gap-2"><MapPin size={18} className="text-blue-600" /> {mechanic.location}</p>
        </div>
        <h2 className="mt-8 font-bold text-slate-900">Expertise</h2>
        <p className="mt-2 text-slate-600">{mechanic.expertise}</p>
        <Link to="/booking/create" className="mt-8 inline-block rounded-xl bg-blue-600 px-8 py-3.5 font-semibold text-white hover:bg-blue-700">
          Book Service
        </Link>
      </div>
    </div>
  );
}
