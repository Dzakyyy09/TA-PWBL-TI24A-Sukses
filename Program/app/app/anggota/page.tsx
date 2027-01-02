import React from 'react'

export default function page() {
  return (
    <div className="min-h-screen w-full bg-white p-6">
      <div className="flex w-full flex-row items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Daftar Anggota</h1>
          <p className="text-sm text-slate-500 mt-1">
            Kelola data anggota, kartu perpustakaan, dan riwayat sirkulasi
          </p>
        </div>
        
          
          <button
          type="button"
          className="shrink-0 whitespace-nowrap bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
        >
          + Tambah Anggota Baru
        </button>
        </div>
      </div>
    

  )
}
