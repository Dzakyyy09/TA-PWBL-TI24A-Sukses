import React from 'react'

export default function page() {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-start gap-3">
        <input
          type="text"
          placeholder="Cari nama peminjam, judul buku, atau ID..."
          className="w-full max-w-md rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-blue-500"
        />
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-blue-600"
          >
            Semua
          </button>
          <button
            type="button"
            className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            Dipinjam
          </button>
          <button
            type="button"
            className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            Selesai
          </button>
          <button
            type="button"
            className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            Terlambat
          </button>
          <button
            type="button"
            className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            Diproses
          </button>
        </div>
        <select
          aria-label="Urutkan peminjaman"
          className="shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm outline-none focus:border-blue-500"
        >
          <option value="terbaru">Urutkan: Terbaru</option>
          <option value="terlama">Urutkan: Terlama</option>
        </select>
        <button
          type="button"
          className="shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-50"
        >
          Rentang Tanggal
        </button>
        <div>
        <p>Total Peminjaman</p>
        <h3>142</h3>
        <span>+12 minggu ini</span>
      </div>
      </div>
      
      
  )
}
