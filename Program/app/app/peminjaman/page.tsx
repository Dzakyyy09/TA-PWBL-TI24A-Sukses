import React from 'react'

export default function page() {
  return (
    <div className="mt-6">
        <input
          type="text"
          placeholder="Cari nama peminjam, judul buku, atau ID..."
          className="w-full max-w-md rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-blue-500"
        />
      </div>
      
  )
}
