import { Link, useNavigate } from 'react-router-dom'
 import { auth } from '../store/auth'
 export default function NavBar() {
 const navigate = useNavigate()
 return (
 <nav className="sticky top-0 z-20 backdrop-blur bg-white/70 border-b">
 <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify
between">
 <Link to="/" className="font-semibold text-lg">Teachers Demo</Link>
 <div className="flex items-center gap-4">
 <Link to="/users" className="hover:underline">Users</Link>
 <Link to="/teachers" className="hover:underline">Teachers</Link>
 {auth.isAuthed ? (
 <button className="px-3 py-1 rounded-lg bg-gray-900 text-white"
 onClick={() => {auth.logout(); navigate('/login')}}>Logout</button>
 ) : (
 <>
 <Link to="/login" className="hover:underline">Login</Link>
 <Link to="/register" className="px-3 py-1 rounded-lg bg-gray-900 
text-white">Register</Link>
 </>
 )}
 </div>
 </div>
 </nav>
 )
 }
