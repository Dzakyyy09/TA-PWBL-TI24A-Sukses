'use client'

import React, { useState } from 'react'
export default function page() {
  return (
    <div>
      <div>
        <h1>Laporan</h1>
        <p>Rekapitulasi sirkulasi peminjaman, pengembalian, dan denda perpustakaan</p>
      </div>
      <div className="flex items-start justify-between">
          <button
            type="button"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Ekspor Laporan
          </button>
          <button 
            type="button"
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cetak PDF
          </button>
        </div>
        <select aria-label="Jenis laporan" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"
      >
        <option value="semua">Jenis Laporan: Semua Sirkulasi</option>
        <option value="peminjaman">Jenis Laporan: Peminjaman</option>
        <option value="denda">Jenis Laporan: Denda &amp; Pengembalian</option>
      </select>
      <button
        type="button"
        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
      >
        Periode: 1 Des 2026 - 16 Des 2026
      </button>
        <select
        aria-label="Format laporan"
        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"
      >
        <option value="bulanan">Format: Bulanan</option>
        <option value="mingguan">Format: Mingguan</option>
        <option value="tahunan">Format: Tahunan</option>
      </select>
      <button
        type="button"
        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
      >
        Bulan Ini
      </button>
      <button
        type="button"
        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
      >
        3 Bulan Terakhir
      </button>
      <button
        type="button"
        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
      >
        Tahun Ini
      </button>
      <input
        type="text"
        placeholder="Search"
        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800"
      />
    </div>
    
    
    
  )
}
