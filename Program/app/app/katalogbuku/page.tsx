import React from 'react'

export default function page() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Katalog Buku</h1>
      <p className="text-sm text-gray-500">Daftar koleksi buku perpustakaan</p>
    <div className="mt-6 flex flex-row items-center justify-start gap-2">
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
        <div className="ml-auto flex items-center gap-2"></div>
        <select
          aria-label="Urutkan buku"
          className="shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm outline-none focus:border-blue-500"
          >
          <option value="terbaru">Urutkan: Terbaru</option>
          <option value="judul-asc">Judul (A - Z)</option>
          <option value="judul-desc">Judul (Z - A)</option>
        </select>
      
            <select aria-label="Filter status buku"
            className="shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm outline-none focus:border-blue-500"
        >
        <option value="semua">Status: Semua</option>
        <option value="tersedia">Tersedia</option>
        <option value="dipinjam">Dipinjam Semua</option>
      </select>
    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        <div>
          <div>
            <img src="/gambar1.jpg" alt="Pemrograman Web dengan Next.js" />
          </div>
          <h2>Pemrograman Web dengan Next.js</h2>
          <div>Teknologi</div>
          <p>Andi Prasetyo</p>
          <p>978-602-1234</p>
          <p>Tersedia: 8 / 10</p>
        </div>
      </div>


      </div>
    </div>
  )
}
