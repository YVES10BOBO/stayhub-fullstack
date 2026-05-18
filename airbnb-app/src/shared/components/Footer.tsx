import { Link } from 'react-router-dom';
import { FaHome, FaTwitter, FaInstagram, FaFacebookF, FaGithub } from 'react-icons/fa';
import { MdExplore } from 'react-icons/md';

const exploreLinks = [
  { label: 'All Listings', to: '/' },
  { label: 'Beach Stays', to: '/?category=beach' },
  { label: 'Mountain Retreats', to: '/?category=mountain' },
  { label: 'City Apartments', to: '/?category=city' },
  { label: 'Countryside Homes', to: '/?category=countryside' },
];

const hostingLinks = [
  { label: 'Become a Host', to: '/become-host' },
  { label: 'Host Resources', to: '/become-host' },
  { label: 'Community Forum', to: '/about' },
  { label: 'Responsible Hosting', to: '/about' },
  { label: 'Insurance & Protection', to: '/about' },
];

const supportLinks = [
  { label: 'Help Center', to: '/about' },
  { label: 'Safety Information', to: '/about' },
  { label: 'Cancellation Options', to: '/about' },
  { label: 'Contact Us', to: '/about' },
  { label: 'Accessibility', to: '/about' },
];

const socials = [
  { icon: FaTwitter, label: 'Twitter', href: '#' },
  { icon: FaInstagram, label: 'Instagram', href: '#' },
  { icon: FaFacebookF, label: 'Facebook', href: '#' },
  { icon: FaGithub, label: 'GitHub', href: '#' },
];

export function Footer() {
  return (
    <footer className="bg-footer text-[#9090a8] mt-auto">
      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 no-underline mb-4">
              <div className="w-9 h-9 bg-brand rounded-xl flex items-center justify-center">
                <FaHome className="text-white text-base" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Stay<span className="text-brand">Hub</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6 text-[#7070858]">
              Your home for discovering unique stays worldwide — from beachfront villas to
              cozy mountain cabins.
            </p>
            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { value: '50+', label: 'Listings' },
                { value: '4', label: 'Categories' },
                { value: '4.9★', label: 'Avg Rating' },
              ].map(({ value, label }) => (
                <div key={label} className="text-center bg-[#1e1e26] rounded-xl py-2.5 px-1">
                  <p className="text-white font-bold text-sm">{value}</p>
                  <p className="text-[10px] text-[#6b6b7a] mt-0.5">{label}</p>
                </div>
              ))}
            </div>
            {/* Social icons */}
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-[#1e1e26] flex items-center justify-center text-[#7070858] hover:bg-brand hover:text-white transition-all duration-200"
                >
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-widest mb-5 flex items-center gap-2">
              <MdExplore className="text-brand" />
              Explore
            </h4>
            <ul className="space-y-3">
              {exploreLinks.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-sm text-[#8888a0] hover:text-white transition-colors no-underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hosting */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-widest mb-5">
              Hosting
            </h4>
            <ul className="space-y-3">
              {hostingLinks.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-sm text-[#8888a0] hover:text-white transition-colors no-underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-widest mb-5">
              Support
            </h4>
            <ul className="space-y-3">
              {supportLinks.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-sm text-[#8888a0] hover:text-white transition-colors no-underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Newsletter mini */}
            <div className="mt-8">
              <p className="text-xs text-white font-semibold mb-2">Get travel inspiration</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 text-xs bg-[#1e1e26] border border-[#2a2a32] rounded-lg px-3 py-2 text-[#ccccdc] placeholder-[#555565] focus:outline-none focus:border-brand transition-colors min-w-0"
                />
                <button className="bg-brand hover:bg-brand-dark text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors shrink-0">
                  Go
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#1e1e2a] bg-[#0e0f1a]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#55556a]">
            © {new Date().getFullYear()} StayHub, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {['Privacy', 'Terms', 'Sitemap', 'Accessibility'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs text-[#55556a] hover:text-[#9090a8] transition-colors no-underline"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
