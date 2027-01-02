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
          <button
          type="button"
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
        >
          + Tambah Anggota Baru
        </button>
        </div>
      </div>
    </div>
  )
}
