import { useState } from 'react'
 import { api } from '../lib/api'
 export default function RegisterTeacher(){
 const [form, setForm] = useState({
 email:'', first_name:'', last_name:'', password:'',
 university_name:'', gender:'male', year_joined:2022, department:''
 })
 const [msg, setMsg] = useState('')
 const submit = async (e:any) => {
 e.preventDefault()
 const { data } = await api.post('/register-teacher', form)
 setMsg(`Created user ${data.user_id} & teacher ${data.teacher_id}`)
 }
 return (
 <div className="max-w-lg mx-auto p-6">
 <h1 className="text-2xl font-semibold mb-4">Register Teacher (single
 API)</h1>
 <form onSubmit={submit} className="grid grid-cols-2 gap-3">
 {[
 ['email','text'],['first_name','text'],['last_name','text'],
 ['password','password'],
 ['university_name','text'],['department','text']
 ].map(([k,t]) => (
 <input key={k} type={t as any} placeholder={k}
 className="col-span-2 md:col-span-1 border rounded-xl px-3 py-2"
 value={(form as any)[k as any]}
 onChange={e=>setForm({...form,[k]:e.target.value})}/>
 ))}
 <select className="border rounded-xl px-3 py-2" value={form.gender}
 onChange={e=>setForm({...form, gender:e.target.value})}>
 <option>male</option><option>female</option><option>other</option>
 </select>
 <input type="number" className="border rounded-xl px-3 py-2"
 placeholder="year_joined" value={form.year_joined}
 onChange={e=>setForm({...form, year_joined:Number(e.target.value)})} />
 <button className="col-span-2 py-2 rounded-xl bg-gray-900 text
white">Create Both</button>
 </form>
 {msg && <p className="mt-3 text-green-700">{msg}</p>}
 </div>
 )
 }
