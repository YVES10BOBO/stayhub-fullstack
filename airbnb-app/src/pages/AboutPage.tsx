import { Link } from 'react-router-dom';
import { FaHome, FaStar, FaCheckCircle, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { FiArrowRight, FiShield, FiZap, FiHeart, FiUsers } from 'react-icons/fi';
import { BsStars } from 'react-icons/bs';

const VALUES = [
  { icon: FiShield, title: 'Trust & Safety', desc: 'Every listing is verified by our team. We protect both guests and hosts at every step.' },
  { icon: FiHeart, title: 'Human-First', desc: 'Real people, real places. We connect travellers with authentic, one-of-a-kind stays.' },
  { icon: BsStars, title: 'Innovation', desc: 'We use AI to make travel discovery effortless — describe your dream and we find it.' },
  { icon: FiUsers, title: 'Community', desc: 'Our hosts and guests form a global community built on respect, generosity and adventure.' },
];

const TEAM = [
  { name: 'Alex Carter', role: 'CEO & Co-founder', avatar: 'A', bio: 'Former Airbnb engineer turned founder. Passionate about making travel accessible to everyone.' },
  { name: 'Mia Chen', role: 'CTO & Co-founder', avatar: 'M', bio: '10 years building consumer products. Leads our AI-powered search and booking infrastructure.' },
  { name: 'Jordan Parks', role: 'Head of Design', avatar: 'J', bio: 'Creates the experiences that make StayHub delightful — from first search to checkout.' },
];

const MILESTONES = [
  { year: '2022', event: 'StayHub founded — first 10 listings live' },
  { year: '2023', event: 'Reached 1,000 bookings; launched mobile app' },
  { year: '2024', event: 'Introduced AI-powered search; 50+ listings' },
  { year: '2025', event: 'Expanding to 10 new cities worldwide' },
];

export default function AboutPage() {
  return (
    <div className="bg-[#f7f7f7] dark:bg-dark-bg">

      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <section className="relative bg-[#0d0d10] py-24 px-6 overflow-hidden text-center">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-brand/10 blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-brand/6 blur-[80px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-brand/15 border border-brand/25 text-brand text-sm font-semibold px-4 py-2 rounded-full mb-8">
            <FaHome className="text-sm" />
            Our Story
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            About <span className="text-brand">StayHub</span>
          </h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
            We believe that every trip should begin with the perfect place to stay.
            StayHub connects travellers with extraordinary spaces and the people who make them special.
          </p>
        </div>
      </section>

      {/* ── Stats ──────────────────────────────────────────────────────── */}
      <section className="bg-white dark:bg-dark-surface border-b border-[#e8e8e8] dark:border-dark-border">
        <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '50+', label: 'Unique Listings' },
            { value: '4', label: 'Destination Types' },
            { value: '4.9★', label: 'Average Rating' },
            { value: '1,200+', label: 'Happy Guests' },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="text-3xl font-black text-brand">{value}</p>
              <p className="text-sm text-[#777777] dark:text-[#9090a0] mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Mission ────────────────────────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Our Mission</span>
              <h2 className="text-3xl font-black text-[#111111] dark:text-[#e8e8ea] mt-3 mb-5 leading-tight">
                Making the world feel like home — one stay at a time
              </h2>
              <p className="text-[#777777] dark:text-[#9090a0] leading-relaxed mb-6">
                We started StayHub because we believed finding a great place to stay shouldn't be complicated,
                expensive, or impersonal. Travel should feel exciting from the very first search.
              </p>
              <p className="text-[#777777] dark:text-[#9090a0] leading-relaxed">
                Today, we offer 50+ handpicked listings across beaches, mountains, cities, and countryside —
                with AI-powered search that helps guests describe their dream stay in plain language.
              </p>
            </div>
            <div className="bg-[#0d0d10] rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-brand/8 blur-3xl" />
              <div className="relative z-10">
                <FaHome className="text-brand text-4xl mb-4" />
                <blockquote className="text-white/85 text-lg italic leading-relaxed">
                  "We don't just list spaces — we curate experiences. Every property on StayHub is chosen
                  because it tells a story."
                </blockquote>
                <p className="text-brand text-sm font-semibold mt-4">— Alex Carter, CEO</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Our Values ─────────────────────────────────────────────────── */}
      <section className="py-16 px-6 bg-white dark:bg-dark-surface border-y border-[#e8e8e8] dark:border-dark-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-brand uppercase tracking-widest">What We Stand For</span>
            <h2 className="text-3xl font-black text-[#111111] dark:text-[#e8e8ea] mt-3">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="p-6 rounded-2xl bg-[#f7f7f7] dark:bg-dark-alt border border-[#ebebeb] dark:border-dark-border hover:border-brand/30 transition-all group text-center">
                <div className="w-12 h-12 bg-brand/10 group-hover:bg-brand/15 rounded-xl flex items-center justify-center mx-auto mb-4 transition-colors">
                  <Icon className="text-brand text-xl" />
                </div>
                <h3 className="font-bold text-[#111111] dark:text-[#e8e8ea] mb-2">{title}</h3>
                <p className="text-sm text-[#777777] dark:text-[#9090a0] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Story Timeline ─────────────────────────────────────────── */}
      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-brand uppercase tracking-widest">Journey</span>
            <h2 className="text-3xl font-black text-[#111111] dark:text-[#e8e8ea] mt-3">Our Story</h2>
          </div>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-5 top-0 bottom-0 w-px bg-[#e8e8e8] dark:bg-dark-border" />
            <div className="space-y-8">
              {MILESTONES.map(({ year, event }) => (
                <div key={year} className="flex gap-6 items-start">
                  <div className="w-10 h-10 rounded-full bg-brand flex items-center justify-center text-white text-xs font-bold shrink-0 relative z-10">
                    {year.slice(2)}
                  </div>
                  <div className="pt-1.5">
                    <span className="text-xs font-bold text-brand">{year}</span>
                    <p className="text-[#111111] dark:text-[#e8e8ea] font-medium mt-0.5">{event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Team ───────────────────────────────────────────────────────── */}
      <section className="py-16 px-6 bg-white dark:bg-dark-surface border-y border-[#e8e8e8] dark:border-dark-border">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-brand uppercase tracking-widest">The People</span>
            <h2 className="text-3xl font-black text-[#111111] dark:text-[#e8e8ea] mt-3">Meet the Team</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM.map(({ name, role, avatar, bio }) => (
              <div key={name} className="p-6 rounded-2xl bg-[#f7f7f7] dark:bg-dark-alt border border-[#ebebeb] dark:border-dark-border text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center text-white text-2xl font-black mx-auto mb-4">
                  {avatar}
                </div>
                <h3 className="font-bold text-[#111111] dark:text-[#e8e8ea]">{name}</h3>
                <p className="text-xs text-brand font-semibold mt-1 mb-3">{role}</p>
                <p className="text-sm text-[#777777] dark:text-[#9090a0] leading-relaxed">{bio}</p>
                <div className="flex justify-center gap-3 mt-4">
                  <a href="#" className="text-[#aaaaaa] hover:text-brand transition-colors"><FaLinkedin /></a>
                  <a href="#" className="text-[#aaaaaa] hover:text-brand transition-colors"><FaTwitter /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features highlight ─────────────────────────────────────────── */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-10 text-[#111111] dark:text-[#e8e8ea]">
            What makes us different
          </h2>
          <div className="space-y-4">
            {[
              { icon: BsStars, title: 'AI-Powered Discovery', desc: 'Describe your perfect stay in plain English — our AI finds listings that match your vision.' },
              { icon: FaStar, title: 'Quality Guaranteed', desc: 'Every listing is reviewed. Our average rating is 4.9★ across all stays.' },
              { icon: FiZap, title: 'Instant Everything', desc: 'Search results in milliseconds, booking confirmed immediately, support 24/7.' },
              { icon: FiShield, title: 'Guest Protection', desc: 'Full refund if a listing doesn\'t match its description. We\'ve got your back.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-4 p-5 bg-white dark:bg-dark-surface rounded-2xl border border-[#ebebeb] dark:border-dark-border hover:border-brand/25 transition-all">
                <div className="w-10 h-10 bg-brand/10 rounded-xl flex items-center justify-center shrink-0">
                  <Icon className="text-brand text-lg" />
                </div>
                <div>
                  <p className="font-bold text-[#111111] dark:text-[#e8e8ea]">{title}</p>
                  <p className="text-sm text-[#777777] dark:text-[#9090a0] mt-0.5 leading-relaxed">{desc}</p>
                </div>
                <FaCheckCircle className="text-brand/40 text-sm ml-auto my-auto shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-white dark:bg-dark-surface border-t border-[#e8e8e8] dark:border-dark-border">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-black text-[#111111] dark:text-[#e8e8ea] mb-4">
            Ready to find your perfect stay?
          </h2>
          <p className="text-[#777777] dark:text-[#9090a0] mb-8">
            Join over 1,200 guests who've already discovered their favourite stays on StayHub.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/listings" className="btn-primary inline-flex items-center gap-2 justify-center">
              Browse Listings <FiArrowRight />
            </Link>
            <Link to="/signup" className="btn-outline inline-flex items-center gap-2 justify-center">
              Create Free Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
