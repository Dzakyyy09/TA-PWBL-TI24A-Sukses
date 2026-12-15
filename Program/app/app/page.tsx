import React from 'react'

export default function page() {
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h1 className="text-xl font-bold text-slate-900">
            Selamat Datang di Portal Perpustakaan Web
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Kelola koleksi buku, pantau sirkulasi peminjaman, dan cek status ketersediaan hari ini.
          </p>
          <button className="mt-3 rounded bg-blue-600 px-3 py-1.5 text-sm text-white">
            Catat Peminjaman
          </button>
        </div>
      </div>
    </div>
  )
}