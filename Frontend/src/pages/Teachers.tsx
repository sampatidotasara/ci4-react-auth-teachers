 import { useEffect, useState } from 'react'
 import { api } from '../lib/api'
 type Row = {
 id:number; user_id:number; university_name:string; gender:string;
 year_joined:number; department?:string;
 email:string; first_name:string; last_name:string;
 }
 export default function Teachers(){
 const [rows, setRows] = useState<Row
 []>([])
 useEffect(() => { api.get('/teachers').then(r => setRows(r.data)) }, [])
 return (
 <div className="max-w-6xl mx-auto p-6">
 <h1 className="text-2xl font-semibold mb-4">Teachers</h1>
 <div className="bg-white rounded-2xl shadow overflow-x-auto">
 <table className="min-w-full">
 <thead className="bg-gray-100">
 <tr>
 {['TID','User','University','Gender','Year','Department'].map(h
 => <th key={h} className="text-left p-3">{h}</th>)}
 </tr>
 </thead>
 <tbody>
 {rows.map(r => (
 <tr key={r.id} className="border-t">
 <td className="p-3">{r.id}</td>
 <td className="p-3">{r.first_name} {r.last_name} ({r.email})</
 td>
 <td className="p-3">{r.university_name}</td>
 <td className="p-3 capitalize">{r.gender}</td>
 <td className="p-3">{r.year_joined}</td>
 <td className="p-3">{r.department || '-'}</td>
 </tr>
 ))}
 </tbody>
 </table>
 </div>
 </div>
 )
 }
