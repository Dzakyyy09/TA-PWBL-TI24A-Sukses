"use client";

import React, { useState } from "react";

export default function Page() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("Semua");

  return (
    <div className="min-h-screen w-full bg-slate-50 p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <section className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Daftar Anggota
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Kelola data anggota, kartu perpustakaan, dan riwayat sirkulasi
            </p>
          </div>

          <button
            type="button"
            className="shrink-0 whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 cursor-pointer"
          >
            + Tambah Anggota Baru
          </button>
        </section>

        <section className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama, NISN/NIM, email, atau nomor kartu..."
            className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 lg:w-80"
          />

          <div className="flex flex-wrap items-center gap-2">
            {["Semua", "Aktif", "Nonaktif", "Suspended"].map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => setActiveFilter(label)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer ${
                  activeFilter === label
                    ? "bg-blue-50 text-blue-700 ring-1 ring-blue-200"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <select
            aria-label="Urutkan anggota"
            defaultValue="Terbaru"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 cursor-pointer"
          >
            <option value="Terbaru">Urutkan: Terbaru</option>
            <option value="Terlama">Urutkan: Terlama</option>
            <option value="NamaAZ">Urutkan: Nama (A-Z)</option>
          </select>
          <select
            aria-label="Tingkat atau Kelas"
            defaultValue="Semua"
            className="appearance-none rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-8 text-xs font-medium text-slate-700 cursor-pointer"
          >
            <option value="Semua">Tingkat/Kelas: Semua</option>
            <option value="X">Tingkat/Kelas: X</option>
            <option value="XI">Tingkat/Kelas: XI</option>
            <option value="XII">Tingkat/Kelas: XII</option>
          </select>
        </section>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <svg
                className="h-4 w-4 text-blue-600"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 20h5v-2a4 4 0 00-4-4h-1m-4 6H3v-2a4 4 0 014-4h4a4 4 0 014 4v2zm-4-10a4 4 0 110-8 4 4 0 010 8zm6 0a3 3 0 100-6"
                />
              </svg>
              <span>Total Anggota</span>
            </div>
            <p className="mt-3 text-3xl font-bold text-slate-900">1,248</p>
            <p className="mt-1 text-xs text-slate-500">
              Total Anggota Terdaftar
            </p>
            <p className="mt-1 text-xs text-slate-400">
              +24 siswa baru bulan ini
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
              <span>Anggota Aktif</span>
            </div>
            <p className="mt-3 text-3xl font-bold text-slate-900">1,192</p>
            <p className="mt-1 text-xs text-slate-500">Status Aktif</p>
            <p className="mt-1 text-xs text-slate-400">95.5% dari total</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              <span>Peminjam Aktif</span>
            </div>
            <p className="mt-3 text-3xl font-bold text-slate-900">186</p>
            <p className="mt-1 text-xs text-slate-500">Sedang Meminjam Buku</p>
            <p className="mt-1 text-xs text-slate-400">Aktif bertransaksi</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
              <span>Kartu Kedaluwarsa / Jatuh Tempo</span>
            </div>
            <p className="mt-3 text-3xl font-bold text-slate-900">12</p>
            <p className="mt-1 text-xs text-slate-500">
              Kartu Habis Masa Berlaku
            </p>
            <p className="mt-1 text-xs text-slate-400">Perlu perpanjangan</p>
          </div>
        </div>
        <section className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 bg-white px-4 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">
              Data Anggota Perpustakaan
            </h2>
          </div>

          <table className="w-full text-left text-sm text-slate-600">
            {/* ... thead & tbody ... */}
          </table>
        </section>
      </div>
      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500 border-b border-slate-200">
            <tr>
              <th className="px-4 py-3">Anggota</th>
              <th className="px-4 py-3">No. Kartu</th>
              <th className="px-4 py-3">Kontak</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            <tr className="hover:bg-slate-50 transition-colors">
              <td className="px-4 py-3">
                <div className="font-medium text-slate-900">Budi Santoso</div>
                <div className="text-xs text-slate-500">NIM: 24313001</div>
              </td>
              <td className="px-4 py-3 font-mono text-xs text-slate-700">
                LIB-2026-001
              </td>
              <td className="px-4 py-3">
                <div className="text-slate-700">budi@email.com</div>
                <div className="text-xs text-slate-500">0812-3456-7890</div>
              </td>
              <td className="px-4 py-3">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                  Aktif
                </span>
              </td>
              <td className="px-4 py-3 text-right">
                <button
                  type="button"
                  className="text-blue-600 hover:text-blue-800 text-xs font-medium cursor-pointer"
                >
                  Detail
                </button>
              </td>
            </tr>
            <tr className="hover:bg-slate-50 transition-colors">
              <td className="px-4 py-3">
                <div className="font-medium text-slate-900">Siti Aminah</div>
                <div className="text-xs text-slate-500">NIM: 24313002</div>
              </td>
              <td className="px-4 py-3 font-mono text-xs text-slate-700">
                LIB-2026-002
              </td>
              <td className="px-4 py-3">
                <div className="text-slate-700">siti@email.com</div>
                <div className="text-xs text-slate-500">0813-9876-5432</div>
              </td>
              <td className="px-4 py-3">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                  Nonaktif
                </span>
              </td>
              <td className="px-4 py-3 text-right">
                <button
                  type="button"
                  className="text-blue-600 hover:text-blue-800 text-xs font-medium cursor-pointer"
                >
                  Detail
                </button>
              </td>
            </tr>
            <tr className="hover:bg-slate-50 transition-colors">
              <td className="px-4 py-3">
                <div className="font-medium text-slate-900">Andi Pratama</div>
                <div className="text-xs text-slate-500">NIM: 24313003</div>
              </td>
              <td className="px-4 py-3 font-mono text-xs text-slate-700">
                LIB-2026-003
              </td>
              <td className="px-4 py-3">
                <div className="text-slate-700">andi@email.com</div>
                <div className="text-xs text-slate-500">0852-1122-3344</div>
              </td>
              <td className="px-4 py-3">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700">
                  Suspended
                </span>
              </td>
              <td className="px-4 py-3 text-right">
                <button
                  type="button"
                  className="text-blue-600 hover:text-blue-800 text-xs font-medium cursor-pointer"
                >
                  Detail
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <p className="text-xs text-slate-500">
            Menampilkan <span className="font-medium text-slate-700">1–3</span>{" "}
            dari <span className="font-medium text-slate-700">420</span> anggota
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled
              className="px-3 py-1.5 text-xs font-medium text-slate-400 bg-white border border-slate-200 rounded-lg cursor-not-allowed"
            >
              Sebelumnya
            </button>
            <button
              type="button"
              className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              Berikutnya
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
