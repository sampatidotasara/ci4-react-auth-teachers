import Card from '../components/Card'
 import { Link } from 'react-router-dom'
 export default function Home() {
 return (
 <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-6">
 <Card title="Auth">
 <p className="mb-4">Register & Login using JWT-based APIs.</p>
 <div className="flex gap-3">
 <Link to="/register" className="px-4 py-2 rounded-xl bg-gray-900 text
white">Register</Link>
 <Link to="/login" className="px-4 py-2 rounded-xl bg-gray-200">Login</
 Link>
 </div>
 </Card>
 <Card title="Single POST (User + Teacher)">
 <p className="mb-4">Create both <code>auth_user</code> and
 <code>teachers</code> in one go.</p>
 <Link to="/register-teacher"
 className="px-4 py-2 rounded-xl bg-gray-900 text-white">Try it</Link>
 </Card>
 <Card title="Users Table">
 <p className="mb-4">Protected route showing <code>auth_user</code>.</p>
 <Link to="/users" className="px-4 py-2 rounded-xl bg-gray-900 text
white">Open Users</Link>
 </Card>
 <Card title="Teachers Table">
 <p className="mb-4">Protected route joining both tables.</p>
 <Link to="/teachers" className="px-4 py-2 rounded-xl bg-gray-900 text
white">Open Teachers</Link>
 </Card>
 </div>
 )
 }
