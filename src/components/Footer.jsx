import { Link } from "react-router-dom"
import logo from "../images/logo.svg"

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-12 px-5 border-t border-slate-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <Link to="/">
            <img src={logo} alt="SpaceX" className="w-24 mb-4 filter brightness-200" />
          </Link>
          <p className="text-sm text-gray-400 leading-relaxed">
            All SpaceX info in one place — rockets, launches, capsules, dragons, crew, starlink, and more telemetry.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-slate-200 uppercase tracking-wider text-xs">Vehicles & Hardware</h4>
          <ul className="text-sm space-y-2 text-gray-400">
            <li><Link to="/rockets" className="hover:text-white transition">Rockets</Link></li>
            <li><Link to="/dragons" className="hover:text-white transition">Dragons</Link></li>
            <li><Link to="/capsules" className="hover:text-white transition">Capsules</Link></li>
            <li><Link to="/cores" className="hover:text-white transition">Cores</Link></li>
            <li><Link to="/ships" className="hover:text-white transition">Ships</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-slate-200 uppercase tracking-wider text-xs">Missions & Infrastructure</h4>
          <ul className="text-sm space-y-2 text-gray-400">
            <li><Link to="/launches" className="hover:text-white transition">Launches</Link></li>
            <li><Link to="/launchpads" className="hover:text-white transition">Launchpads</Link></li>
            <li><Link to="/landpads" className="hover:text-white transition">Landpads</Link></li>
            <li><Link to="/payloads" className="hover:text-white transition">Payloads</Link></li>
            <li><Link to="/starlink" className="hover:text-white transition">Starlink</Link></li>
            <li><Link to="/roadster" className="hover:text-white transition">Tesla Roadster</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-slate-200 uppercase tracking-wider text-xs">Data & Credits</h4>
          <p className="text-sm text-gray-400 mb-3 leading-relaxed">
            Powered by the open-source <a href="https://github.com/r-spacex/SpaceX-API" target="_blank" rel="noreferrer" className="underline hover:text-white transition">SpaceX API v4</a>.
          </p>
          <div className="text-xs text-gray-500">
            Unofficial fan app built for exploring SpaceX mission telemetry.
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
        <div>
          &copy; {new Date().getFullYear()} SpaceX Explorer. All rights reserved.
        </div>
        <div className="flex gap-6">
          <Link to="/" className="hover:text-gray-400 transition">Home</Link>
          <Link to="/crew" className="hover:text-gray-400 transition">Crew</Link>
          <a href="https://www.spacex.com" target="_blank" rel="noreferrer" className="hover:text-gray-400 transition">Official SpaceX</a>
        </div>
      </div>
    </footer>
  )
}
