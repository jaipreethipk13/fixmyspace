import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { ArrowRight, CheckCircle, Zap, Shield, BarChart2, Clock, Users, Wrench, Star, ChevronDown, ChevronUp, MapPin, Bell, TrendingUp } from "lucide-react";
import { useState } from "react";

const features = [
  { icon: Zap, title: "Instant Reporting", desc: "Submit maintenance issues in seconds with our streamlined form — attach photos, set priority, and track in real time." },
  { icon: Shield, title: "Role-Based Access", desc: "Separate portals for residents, administrators, and maintenance workers with tailored views and permissions." },
  { icon: BarChart2, title: "Analytics Dashboard", desc: "Gain insights into complaint trends, resolution times, and worker performance with live charts." },
  { icon: Clock, title: "Real-Time Tracking", desc: "Follow every status change from submission to completion with a full audit trail." },
  { icon: MapPin, title: "Location Tagging", desc: "Pinpoint the exact location of every issue for faster dispatch and resolution." },
  { icon: Bell, title: "Smart Notifications", desc: "Automatic updates keep all stakeholders informed at every stage of the process." },
];

const steps = [
  { n: "01", title: "Report the Issue", desc: "Fill in the complaint form with title, category, description, location, and an optional photo." },
  { n: "02", title: "Admin Assigns Worker", desc: "The admin reviews the complaint, sets priority, and assigns the right maintenance worker." },
  { n: "03", title: "Track to Completion", desc: "The worker updates progress in real time. You receive status updates until the issue is resolved." },
];

const faqs = [
  { q: "Who can use FixMySpace?", a: "FixMySpace is designed for residential complexes, commercial buildings, universities, and any facility that needs structured maintenance management." },
  { q: "How do I report an issue?", a: "Register as a user, log in, and click 'Report Issue'. Fill in the details, attach a photo if needed, and submit. You'll receive updates as the issue progresses." },
  { q: "Can I track my complaint status?", a: "Yes. Your dashboard shows real-time status for every complaint you've submitted, along with a full history of status changes." },
  { q: "How are workers assigned?", a: "Administrators review incoming complaints and assign them to available workers based on skill and workload. Workers are notified immediately." },
  { q: "Is my data secure?", a: "All data is encrypted in transit and at rest. Authentication uses JWT tokens and role-based access control ensures users only see what they're permitted to." },
];

function FAQ({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition-colors">
        <span className="text-sm font-semibold text-gray-900">{q}</span>
        {open ? <ChevronUp size={16} className="text-gray-400 flex-shrink-0" /> : <ChevronDown size={16} className="text-gray-400 flex-shrink-0" />}
      </button>
      {open && <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">{a}</div>}
    </div>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary-50 text-primary-700 rounded-full text-xs font-semibold mb-6 border border-primary-100">
              <TrendingUp size={12} /> Smart Maintenance Platform
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
              Maintenance Management,<br />
              <span className="text-primary-600">Made Smarter.</span>
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-2xl mx-auto">
              FixMySpace streamlines every step — from issue reporting to resolution — giving residents, admins, and workers one unified platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/register" className="btn-primary px-6 py-3 text-base">
                Report an Issue <ArrowRight size={16} />
              </Link>
              <a href="#features" className="btn-secondary px-6 py-3 text-base">
                Explore Platform
              </a>
            </div>
          </div>

          {/* Dashboard preview */}
          <div className="mt-16 relative">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-card-lg overflow-hidden max-w-5xl mx-auto">
              <div className="bg-gray-50 border-b border-gray-100 px-4 py-3 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <div className="flex-1 mx-4 bg-white rounded-md px-3 py-1 text-xs text-gray-400 border border-gray-200">app.fixmyspace.io/admin</div>
              </div>
              <div className="p-6 bg-gray-50">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                  {[
                    ["Total Issues","128","text-blue-600"],
                    ["Pending","34","text-amber-600"],
                    ["In Progress","22","text-indigo-600"],
                    ["Completed","72","text-emerald-600"],
                  ].map(([l,v,c])=>(
                    <div key={l} className="bg-white rounded-xl p-4 border border-gray-100 shadow-card">
                      <p className="text-xs text-gray-500 mb-1">{l}</p>
                      <p className={`text-2xl font-bold ${c}`}>{v}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-white rounded-xl border border-gray-100 shadow-card p-4">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm font-semibold text-gray-700">Recent Complaints</p>
                    <span className="badge bg-primary-50 text-primary-700">Live</span>
                  </div>
                  {[
                    ["Broken AC Unit","Block A - Room 204","HIGH","IN_PROGRESS"],
                    ["Water Leakage","Block B - Corridor","URGENT","PENDING"],
                    ["Elevator Fault","Main Lobby","MEDIUM","ASSIGNED"],
                  ].map(([t,l,p,s])=>(
                    <div key={t} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
                      <div>
                        <p className="text-sm font-medium text-gray-800">{t}</p>
                        <p className="text-xs text-gray-400">{l}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`badge text-xs ${p==="URGENT"?"bg-rose-50 text-rose-700":p==="HIGH"?"bg-red-50 text-red-700":"bg-amber-50 text-amber-700"}`}>{p}</span>
                        <span className={`badge text-xs ${s==="PENDING"?"bg-amber-50 text-amber-700":s==="IN_PROGRESS"?"bg-indigo-50 text-indigo-700":"bg-blue-50 text-blue-700"}`}>{s.replace("_"," ")}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-semibold text-primary-600 uppercase tracking-widest mb-3">The Problem</p>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Maintenance chaos costs time and trust.</h2>
            <p className="text-gray-500 leading-relaxed mb-6">
              Scattered WhatsApp messages, lost emails, and verbal complaints lead to missed issues, frustrated residents, and overworked staff. There's no visibility, no accountability, and no data.
            </p>
            <ul className="space-y-3">
              {["No centralized complaint tracking","Workers don't know what to prioritize","Residents have no visibility into progress","Admins can't measure performance"].map(i=>(
                <li key={i} className="flex items-center gap-3 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-primary-500 flex-shrink-0" /> {i}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[["98%","Resolution Rate"],["< 2hrs","Avg Response Time"],["500+","Issues Resolved"],["3 Roles","Unified Platform"]].map(([v,l])=>(
              <div key={l} className="card p-6 text-center">
                <p className="text-3xl font-extrabold text-primary-600 mb-1">{v}</p>
                <p className="text-sm text-gray-500">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-primary-600 uppercase tracking-widest mb-3">Features</p>
            <h2 className="text-3xl font-bold text-gray-900">Everything you need, nothing you don't.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card p-6 hover:shadow-card-md transition-shadow">
                <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center mb-4">
                  <Icon size={20} className="text-primary-600" />
                </div>
                <h3 className="text-sm font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-primary-600 uppercase tracking-widest mb-3">How It Works</p>
            <h2 className="text-3xl font-bold text-gray-900">Three steps to resolution.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map(({ n, title, desc }) => (
              <div key={n} className="text-center">
                <div className="w-12 h-12 bg-primary-600 text-white rounded-2xl flex items-center justify-center text-lg font-bold mx-auto mb-4">{n}</div>
                <h3 className="text-base font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-primary-600 uppercase tracking-widest mb-3">Benefits</p>
            <h2 className="text-3xl font-bold text-gray-900">Built for every stakeholder.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { role: "Residents", icon: Users, points: ["Submit issues in under 60 seconds","Real-time status tracking","Full complaint history","Photo attachments"] },
              { role: "Administrators", icon: Shield, points: ["Centralized complaint management","Assign & prioritize tasks","Analytics & reporting","Worker performance tracking"] },
              { role: "Workers", icon: Wrench, points: ["Clear task assignments","Priority-based work queue","Update status on the go","Add completion remarks"] },
            ].map(({ role, icon: Icon, points }) => (
              <div key={role} className="card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 bg-primary-50 rounded-lg flex items-center justify-center">
                    <Icon size={18} className="text-primary-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">{role}</h3>
                </div>
                <ul className="space-y-2.5">
                  {points.map(p => (
                    <li key={p} className="flex items-center gap-2.5 text-sm text-gray-600">
                      <CheckCircle size={14} className="text-emerald-500 flex-shrink-0" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-4">
            <p className="text-xs font-semibold text-primary-600 uppercase tracking-widest mb-3">Testimonials</p>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">What people are saying.</h2>
            <p className="text-xs text-gray-400 italic">* Sample content for illustration purposes</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5 mt-10">
            {[
              { name: "Sarah M.", role: "Resident", text: "I reported a water leak and it was fixed within 4 hours. The tracking feature is brilliant." },
              { name: "James K.", role: "Facility Manager", text: "FixMySpace replaced our entire WhatsApp-based system. The analytics alone are worth it." },
              { name: "Priya R.", role: "Maintenance Worker", text: "I always know exactly what to work on next. No more confusion about priorities." },
            ].map(({ name, role, text }) => (
              <div key={name} className="card p-6">
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} className="text-amber-400 fill-amber-400" />)}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">"{text}"</p>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{name}</p>
                  <p className="text-xs text-gray-400">{role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold text-primary-600 uppercase tracking-widest mb-3">FAQ</p>
            <h2 className="text-3xl font-bold text-gray-900">Frequently asked questions.</h2>
          </div>
          <div className="space-y-2">
            {faqs.map(f => <FAQ key={f.q} {...f} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to fix your space?</h2>
          <p className="text-gray-500 mb-8">Join thousands of facilities already using FixMySpace to manage maintenance smarter.</p>
          <Link to="/register" className="btn-primary px-8 py-3 text-base">
            Get Started Free <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 bg-primary-600 rounded-lg flex items-center justify-center">
                  <Wrench size={14} className="text-white" />
                </div>
                <span className="text-white font-bold">FixMySpace</span>
              </div>
              <p className="text-sm leading-relaxed">Smart maintenance reporting and management for modern facilities.</p>
            </div>
            {[
              { title: "Product", links: ["Features", "How It Works", "Pricing", "Changelog"] },
              { title: "Company", links: ["About", "Blog", "Careers", "Press"] },
              { title: "Support", links: ["Documentation", "Contact", "Status", "Privacy Policy"] },
            ].map(({ title, links }) => (
              <div key={title}>
                <p className="text-white text-sm font-semibold mb-3">{title}</p>
                <ul className="space-y-2">
                  {links.map(l => <li key={l}><a href="#" className="text-sm hover:text-white transition-colors">{l}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs">© 2025 FixMySpace. All rights reserved.</p>
            <p className="text-xs">Built with React, Spring Boot & AWS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
