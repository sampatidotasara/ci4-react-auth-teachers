 import { Routes, Route, Navigate } from 'react-router-dom'
 import NavBar from './components/NavBar'
 import Home from './pages/Home'
 import Login from './pages/Login'
 import Register from './pages/Register'
 import RegisterTeacher from './pages/RegisterTeacher'
 import Users from './pages/Users'
 import Teachers from './pages/Teachers'
 import { auth } from './store/auth'
 function Protected({ children }: { children: JSX.Element }) {
 if (!auth.isAuthed) return <Navigate to="/login" replace />
 return children
 }
 export default function App() {
 return (
 <div>
 <NavBar />
 <Routes>
 <Route path="/" element={<Home />} />
 <Route path="/login" element={<Login />} />
 <Route path="/register" element={<Register />} />
 <Route path="/register-teacher" element={<RegisterTeacher />} />
 <Route path="/users" element={<Protected><Users /></Protected>} />
 <Route path="/teachers" element={<Protected><Teachers /></Protected>} />
 </Routes>
 </div>
 )
 }
