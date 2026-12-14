import React from 'react'

export default function page() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Katalog Buku</h1>
      <p className="text-sm text-gray-500">Daftar koleksi buku perpustakaan</p>
    <div className="mt-6 flex flex-row items-center justify-between gap-4">
        <input
          type="text"
          placeholder="Cari judul, penulis, kategori, atau ISBN..."
          className="w-full max-w-md rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-blue-500"
        />
        <div className="flex flex-wrap gap-2">
          <button type="button" className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700">Semua</button>
          <button type="button" className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700">Teknologi</button>
          <button type="button" className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700">Fiksi</button>
          <button type="button" className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700">Sains</button>
          <button type="button" className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700">Sosial</button>
          <button type="button" className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700">Sejarah</button>
        </div>
    


      </div>
    </div>
  )
}
