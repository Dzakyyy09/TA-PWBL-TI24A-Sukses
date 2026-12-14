import React from 'react'

export default function page() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Katalog Buku</h1>
      <p className="text-sm text-gray-500">Daftar koleksi buku perpustakaan</p>
    <div className="mt-6">
        <input
          type="text"
          placeholder="Cari judul, penulis, kategori, atau ISBN..."
          className="w-full max-w-md rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-blue-500"
        />
        <div className="mt-4 flex flex-wrap gap-2">
        <button type="button">Semua</button>
        <button type="button">Teknologi</button>
        <button type="button">Fiksi</button>
        <button type="button">Sains</button>
        <button type="button">Sosial</button>
        <button type="button">Sejarah</button>
      </div>
      </div>
    </div>
  )
}
