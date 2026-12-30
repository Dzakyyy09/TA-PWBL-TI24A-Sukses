import React from 'react'

export default function page() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900 sm:px-6 lg:px-8">
     <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="w-full text-left sm:w-auto">
            <p className="text-xs text-slate-400">Dashboard / Peminjaman</p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">Peminjaman Buku</h1>
            <p className="mt-1 text-sm text-slate-500">
  Kelola data peminjaman, pengembalian, dan status sirkulasi buku perpustakaan
</p>
          </div>

          <button
            type="button"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            + Tambah Peminjaman Baru
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <input
            type="text"
            placeholder="Cari nama peminjam, judul buku, atau ID..."
            className="w-full max-w-md rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-blue-500"
          />
          </div>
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
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Kartu 1: Total Peminjaman */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Total Peminjaman</p>
          <div className="mt-2 flex items-baseline justify-between">
            <h3 className="text-2xl font-bold text-slate-900">142</h3>
            <span className="text-xs font-medium text-emerald-600">+12 minggu ini</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Sedang Dipinjam</p>
          <div className="mt-2">
            <h3 className="text-2xl font-bold text-slate-900">38 Buku</h3>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Terlambat</p>
          <div className="mt-2 flex items-baseline justify-between">
            <h3 className="text-2xl font-bold text-red-600">4 Buku</h3>
            <span className="rounded-full border border-red-100 bg-red-50 px-2 py-0.5 text-[10px] font-semibold text-red-700">
              Buku
            </span>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Selesai Hari Ini</p>
          <div className="mt-2 flex items-baseline justify-between">
            <h3 className="text-2xl font-bold text-emerald-600">15 Buku</h3>
            <span className="rounded-full border border-emerald-100 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
              Selesai
            </span>
          </div>
        </div>
       <div className="mt-6 w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="w-full overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="whitespace-nowrap px-4 py-3.5">ID PINJAM</th>
                <th className="whitespace-nowrap px-4 py-3.5">PEMINJAM</th>
                <th className="whitespace-nowrap px-4 py-3.5">BUKU</th>
                <th className="whitespace-nowrap px-4 py-3.5">TGL PINJAM</th>
                <th className="whitespace-nowrap px-4 py-3.5">TGL KEMBALI</th>
                <th className="whitespace-nowrap px-4 py-3.5">STATUS</th>
                <th className="whitespace-nowrap px-4 py-3.5 text-right">AKSI</th>
              </tr>
              <tr className="hover:bg-slate-50/70">
                <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-slate-500">
                  PJM-2026-0482
                </td>
                <td className="whitespace-nowrap px-4 py-3.5">
                  <div className="font-semibold text-slate-900">Ahmad Fauzi</div>
                  <div className="text-xs text-slate-400">21040102</div>
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 font-medium text-slate-900">
                  Pemrograman Web dengan Next.js
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">
                  10 Des 2026
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">
                  17 Des 2026
                </td>
                <td className="whitespace-nowrap px-4 py-3.5">
                  <span className="rounded-full border border-blue-100 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                    Dipinjam
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-right">
                  <div className="inline-flex gap-2">
                    <button
                      type="button"
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Kembalikan
                    </button>
                    <button
                      type="button"
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Detail
                    </button>
                  </div>
                </td>
                <tr className="hover:bg-slate-50/70">
                <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-slate-500">
                  PJM-2026-0481
                </td>
                <td className="whitespace-nowrap px-4 py-3.5">
                  <div className="font-semibold text-slate-900">Siti Rahmawati</div>
                  <div className="text-xs text-slate-400">21040115</div>
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 font-medium text-slate-900">
                  Algoritma dan Struktur Data
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">
                  08 Des 2026
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">
                  15 Des 2026
                </td>
                <td className="whitespace-nowrap px-4 py-3.5">
                  <span className="rounded-full border border-blue-100 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                    Dipinjam
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-right">
                  <div className="inline-flex gap-2">
                    <button
                      type="button"
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Kembalikan
                    </button>
                    <button
                      type="button"
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Detail
                    </button>
                  </div>
                </td>
              </tr>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm" />
          </table>
        </div>
        
      </div>
        
      </div>
      </div>
      
      
  )
}
