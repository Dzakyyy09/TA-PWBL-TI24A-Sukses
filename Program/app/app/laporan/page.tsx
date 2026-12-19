"use client";

import React, { useState } from "react";
export default function Laporan() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const rows = [
    
    {
      periode: "01 - 15 Des 2026",
      pinjam: 420,
      kembali: 385,
      telat: 12,
      denda: "Rp 340.000",
      status: "Selesai",
    },
    {
      periode: "Nov 2026",
      pinjam: 980,
      kembali: 910,
      telat: 28,
      denda: "Rp 820.000",
      status: "Selesai",
    },
    {
      periode: "Okt 2026",
      pinjam: 1120,
      kembali: 1040,
      telat: 35,
      denda: "Rp 950.000",
      status: "Selesai",
    },
    {
      periode: "Sep 2026",
      pinjam: 850,
      kembali: 790,
      telat: 22,
      denda: "Rp 580.000",
      status: "Selesai",
    },
    
  ];
  return (
    <div className="min-h-screen bg-slate-50 p-6 text-slate-900">
      <div className="mx-auto max-w-7xl space-y-5">
        <div>
          <h1 className="text-2xl font-bold">Laporan</h1>
          <p className="text-sm text-slate-500">
            Rekapitulasi sirkulasi peminjaman, pengembalian, dan denda
            perpustakaan
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white"
        >
          Ekspor Laporan
        </button>
        <button
          type="button"
          className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700"
        >
          Cetak PDF
        </button>
      </div>
      <select
        aria-label="Jenis laporan"
        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"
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
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Total Peminjaman</p>
          <h2 className="mt-2 text-2xl font-bold">1,420</h2>
          <p className="mt-2 text-xs text-slate-500">
            <span className="font-semibold text-emerald-600">+12%</span> dari
            bulan lalu
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Pengembalian Tepat Waktu</p>
          <h2 className="mt-2 text-2xl font-bold">1,248</h2>
          <p className="mt-2 text-xs text-slate-500">
            87.8% tingkat pengembalian
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Buku Terlambat / Dipinjam</p>
          <h2 className="mt-2 text-2xl font-bold">142</h2>
          <p className="mt-2 text-xs text-slate-500">30 kasus belum kembali</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Total Denda Terkumpul</p>
          <h2 className="mt-2 text-2xl font-bold">Rp 1.450.000</h2>
          <p className="mt-2 text-xs text-slate-500">15 transaksi denda</p>
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">
                Tren Peminjaman &amp; Pengembalian
              </h2>
              <div className="flex gap-4 text-xs text-slate-600">
                <span>● Peminjaman</span>
                <span>● Pengembalian</span>
              </div>
            </div>
          </div>
        </div>
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 px-5 py-3.5">
            <h2 className="text-sm font-semibold">
              Rincian Laporan Sirkulasi Buku
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                  <th className="px-5 py-3">Periode / Tanggal</th>
                  <th className="px-5 py-3">Buku Dipinjam</th>
                  <th className="px-5 py-3">Buku Dikembalikan</th>
                  <th className="px-5 py-3">Terlambat</th>
                  <th className="px-5 py-3">Denda Terkumpul</th>
                  <th className="px-5 py-3">Status Laporan</th>
                </tr>
              </thead>
              
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
