"use client";

import React, { useState } from "react";

export default function Page() {
  const [isTambahOpen, setIsTambahOpen] = useState(false);

  return (
    <div className="min-h-screen overflow-x-clip bg-slate-50 p-4 text-slate-900 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div>
          <h1 className="text-2xl font-bold">Katalog Buku</h1>
          <p className="text-sm text-gray-500">
            Daftar koleksi buku perpustakaan
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsTambahOpen(true)}
          className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-blue-700 sm:w-auto"
        >
          <span>+</span>
          <span>Tambah Buku</span>
        </button>
      </div>

      <div className="mt-6 flex flex-col gap-3 xl:flex-row xl:flex-wrap xl:items-center">
        <input
          type="text"
          placeholder="Cari judul, penulis, kategori, atau ISBN..."
          className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-blue-500 xl:w-72"
        />

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
          >
            Semua
          </button>
          <button
            type="button"
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
          >
            Teknologi
          </button>
          <button
            type="button"
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
          >
            Fiksi
          </button>
          <button
            type="button"
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
          >
            Sains
          </button>
          <button
            type="button"
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
          >
            Sosial
          </button>
          <button
            type="button"
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
          >
            Sejarah
          </button>
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center xl:ml-auto"></div>
        <select
          aria-label="Urutan buku"
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 sm:w-auto"
        >
          <option value="terbaru">Urutkan: Terbaru</option>
          <option value="judul-asc">Judul (A - Z)</option>
          <option value="judul-desc">Judul (Z - A)</option>
        </select>

        <select
          aria-label="Status buku"
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 sm:w-auto"
        >
          <option value="semua">Status: Semua</option>
          <option value="tersedia">Tersedia</option>
          <option value="dipinjam">Dipinjam Semua</option>
        </select>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        <article className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
          <div className="flex h-36 items-end rounded-lg bg-slate-900 p-3 text-xs font-bold text-sky-300">
            ---
          </div>
          <span className="mt-2 inline-block rounded bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-blue-700">
            Teknologi
          </span>
          <h2 className="mt-2 text-xs font-bold text-slate-900">
            Pemrograman Web dengan Next.js
          </h2>

          <div className="mt-2 space-y-1 text-[11px] text-slate-500">
            <p className="truncate">Penulis: Andi Prasetyo</p>
            <p className="truncate">ISBN: 978-602-1234</p>
            <div className="mt-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Tersedia: 8 / 10
              </span>
              <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  className="flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Detail
                </button>
                <button
                  type="button"
                  className="flex-1 rounded-lg bg-blue-600 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-blue-700"
                >
                  Pinjam Buku
                </button>
              </div>
            </div>
          </div>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
          <div className="flex h-36 items-end rounded-lg bg-slate-900 p-3 text-xs font-bold text-sky-300">
            ---
          </div>
          <span className="mt-1 inline-block rounded bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-blue-700">
            Teknologi
          </span>
          <h2 className="mt-3 text-xs font-bold text-slate-900">
            Dasar-Dasar Basis Data
          </h2>
          <div className="mt-2 space-y-1 text-[11px] text-slate-500">
            <p className="truncate">Penulis: Prof Ir.Fahmawati</p>
            <p className="truncate">ISBN: 978-602-5678</p>
            <div className="mt-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Tersedia: 3 / 5
              </span>
              <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  className="flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Detail
                </button>
                <button
                  type="button"
                  className="flex-1 rounded-lg bg-blue-600 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-blue-700"
                >
                  Pinjam Buku
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
      <div className="mt-auto flex flex-col gap-3 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
        <p className="text-slate-500">Menampilkan 1 - 10 dari 420 buku</p>
        <div className="flex flex-wrap items-center gap-1.5"></div>
        <button
          type="button"
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-600 hover:bg-slate-50"
        >
          Sebelumnya
        </button>
        <button
          type="button"
          className="rounded-lg bg-blue-600 px-3 py-1.5 font-semibold text-white"
        >
          1
        </button>
      </div>
    </div>
  );
}
