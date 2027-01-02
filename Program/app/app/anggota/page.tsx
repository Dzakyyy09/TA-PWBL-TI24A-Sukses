import React from 'react'

export default function page() {
  return (
    <div className="min-h-screen bg-white p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Daftar Anggota</h1>
          <p className="text-sm text-slate-500 mt-1">
            Kelola data anggota, kartu perpustakaan, dan riwayat sirkulasi
          </p>
        </div>
      </div>
    </div>
  )
}
