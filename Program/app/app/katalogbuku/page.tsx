"use client";

import React, { useState } from "react";
const books = [
  {
    id: 1,
    title: "Next.js",
    author: "Tim",
    category: "Teknologi",
    isbn: "978-000-001",
  },
  {
    id: 2,
    title: "Database Basics",
    author: "Tim",
    category: "Teknologi",
    isbn: "978-000-002",
  },
];
export default function Page() {
  const [isTambahOpen, setIsTambahOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
  };
  const getVisibleBooks = () => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return books;

    return books.filter((book) =>
      [book.title, book.author, book.category, book.isbn].some((field) =>
        field.toLowerCase().includes(query),
      ),
    );
  };
  const visibleBooks = getVisibleBooks();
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
          value={searchQuery ?? ""}
          onChange={(e) => handleSearchChange(e.target.value)}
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

      <div className="mt-6 w-full rounded-2xl border-2 border-slate-200 bg-slate-50/70 px-2.5 pt-2 pb-4 sm:px-3 sm:pt-2.5 sm:pb-5">
        {visibleBooks.length === 0 ? (
          <div className="flex min-h-48 items-center justify-center">
            <p className="text-sm text-slate-500">Buku tidak ditemukan.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 xl:gap-2.5">
            <article className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
              <div className="flex h-36 items-center justify-center rounded-lg bg-emerald-100 p-4">
                <div className="flex h-28 w-20 flex-col justify-end rounded-md bg-emerald-800 p-2 text-[9px] font-bold leading-tight text-white shadow-sm">
                  Pemrograman Web dengan Next.js
                </div>
              </div>

              <div className="mt-2 space-y-1 text-[11px] text-slate-500">
                <h3 className="mt-3 text-sm font-bold text-slate-900">
                  Pemrograman Web dengan Next.js
                </h3>
                <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-semibold text-blue-700">
                  Teknologi
                </span>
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
              <div className="flex h-36 items-center justify-center rounded-lg bg-indigo-100 p-4">
                <div className="flex h-28 w-20 flex-col justify-end rounded-md bg-indigo-800 p-2 text-[9px] font-bold leading-tight text-white shadow-sm">
                  Dasar-Dasar Basis Data
                </div>
              </div>
              <div className="mt-2 space-y-1 text-[11px] text-slate-500">
                <h3 className="mt-3 text-sm font-bold text-slate-900">
                  Dasar-Dasar Basis Data
                </h3>
                <div className="mt-3">
                  <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-semibold text-blue-700">
                    Teknologi
                  </span>
                </div>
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
        )}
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
        <div className="inline-flex overflow-hidden rounded-lg border border-slate-200 bg-white">
          <button
            type="button"
            className="bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white"
          >
            1
          </button>
          <button
            type="button"
            className="border-l border-slate-200 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            2
          </button>

          <button
            type="button"
            className="border-l border-slate-200 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            3
          </button>
        </div>
      </div>
    </div>
  );
}
