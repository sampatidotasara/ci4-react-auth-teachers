 import { useEffect, useState } from 'react'
 import { api } from '../lib/api'
 type User = { id:number; email:string; first_name:string; last_name:string }
 export default function Users(){
 const [rows, setRows] = useState<User
 []>([])
 useEffect(() => { api.get('/users').then(r => setRows(r.data)) }, [])
 return (
 <div className="max-w-6xl mx-auto p-6">
 <h1 className="text-2xl font-semibold mb-4">Users</h1>
 <div className="bg-white rounded-2xl shadow overflow-x-auto">
 <table className="min-w-full">
 <thead className="bg-gray-100">
 <tr>
 {['ID','Email','First Name','Last Name'].map(h => <th key={h}
 className="text-left p-3">{h}</th>)}
 </tr>
 </thead>
 <tbody>
 {rows.map(u => (
 <tr key={u.id} className="border-t">
 <td className="p-3">{u.id}</td>
 <td className="p-3">{u.email}</td>
 <td className="p-3">{u.first_name}</td>
 <td className="p-3">{u.last_name}</td>
 </tr>
 ))}
 </tbody>
 </table>
 </div>
 </div>
 )
 }
