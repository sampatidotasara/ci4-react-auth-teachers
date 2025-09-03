 import { useState } from 'react'
 import { api } from '../lib/api'
 export default function Register(){
 const [form, setForm] = useState({ email:'', first_name:'', last_name:'',
 password:'' })
 const [msg, setMsg] = useState('')
 const submit = async (e:any) => {
 e.preventDefault()
 const { data } = await api.post('/register', form)
 setMsg(`Registered user id ${data.id}`)
 }
 return (
 <div className="max-w-md mx-auto p-6">
 <h1 className="text-2xl font-semibold mb-4">Register</h1>
 <form onSubmit={submit} className="space-y-3">
 {['email','first_name','last_name','password'].map(k => (
 <input key={k} type={k==='password'?'password':'text'} placeholder={k}
 className="w-full border rounded-xl px-3 py-2" value={(form as any)
 [k]}
 onChange={e=>setForm({...form,[k]:e.target.value})}/>
 ))}
 <button className="w-full py-2 rounded-xl bg-gray-900 text
white">Create</button>
 </form>
 {msg && <p className="mt-3 text-green-700">{msg}</p>}
 </div>
 )
 }
