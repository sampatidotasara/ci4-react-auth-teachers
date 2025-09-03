 import { useState } from 'react'
 import { api } from '../lib/api'
 import { auth } from '../store/auth'
 import { useNavigate } from 'react-router-dom'
 export default function Login(){
 const [form, setForm] = useState({ email:'', password:'' })
 const [err, setErr] = useState('')
 const nav = useNavigate()
 const submit = async (e:any) => {
 e.preventDefault()
 try {
 const { data } = await api.post('/login', form)
 auth.token = data.token
 nav('/')
 } catch (e:any) {
 setErr(e?.response?.data?.message || 'Login failed')
 }
 }
 return (
 <div className="max-w-md mx-auto p-6">
 <h1 className="text-2xl font-semibold mb-4">Login</h1>
 <form onSubmit={submit} className="space-y-3">
 {['email','password'].map(k => (
 <input key={k} type={k==='password'?'password':'text'} placeholder={k}
 className="w-full border rounded-xl px-3 py-2" value={(form as any)
 [k]}
 onChange={e=>setForm({...form,[k]:e.target.value})}/>
 ))}
 <button className="w-full py-2 rounded-xl bg-gray-900 text
white">Login</button>
</form>
 {err && <p className="mt-3 text-red-700">{err}</p>}
 </div>
 )
 }
