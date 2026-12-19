import React from 'react'
import Link from 'next/link'

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-6xl space-y-4">
        <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800">
          Info: Data pada dasbor ini masih menggunakan contoh tampilan awal.
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
            <span>Beranda Utama</span>
            <span>Senin, 14 Des 2026</span>
          </div>
          <h1 className="mt-2 text-xl font-bold tracking-tight text-slate-900">
            Selamat Datang di Portal Perpustakaan Web
          </h1>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            Kelola koleksi buku, pantau sirkulasi peminjaman, dan cek status ketersediaan hari ini.
          </p>
          <button className="mt-3 rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700">
            Catat Peminjaman
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="text-sm text-slate-500">Total Koleksi</div>
            <div className="mt-1 text-2xl font-bold tracking-tight text-slate-900">2,450 Buku</div>
            <div className="mt-1 text-xs font-medium text-emerald-600">+14 buku minggu ini</div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="text-sm text-slate-500">Dipinjam Saat Ini</div>
            <div className="mt-1 text-2xl font-bold tracking-tight text-slate-900">184 Buku</div>
            <div className="mt-1 text-xs text-slate-500">Sirkulasi aktif</div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="text-sm text-slate-500">Anggota Aktif</div>
            <div className="mt-1 text-2xl font-bold tracking-tight text-slate-900">842 Anggota</div>
            <div className="mt-1 text-xs font-medium text-emerald-600">+8 pendaftaran baru</div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="text-sm text-slate-500">Terlambat Kembali</div>
            <div className="mt-1 text-2xl font-bold tracking-tight text-red-600">12 Buku</div>
            <div className="mt-1 text-xs font-medium text-red-600">Butuh tindakan</div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <h2 className="text-lg font-bold tracking-tight text-slate-900">Buku Terbaru & Populer</h2>
          <Link
            href="/katalogbuku"
            className="text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 hover:underline"
          >
            Lihat Semua
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="font-semibold text-slate-900">Pemrograman Web Modern</div>
            <div className="mt-1 text-xs text-slate-500">Penulis: Pustakawan</div>
            <div className="text-xs text-slate-500">Kategori: Teknologi</div>
            <div className="mt-1 text-sm text-emerald-600">Tersedia: 8/10</div>
            <div className="mt-3 flex gap-2">
              <button className="flex-1 rounded border border-slate-300 px-3 py-1 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50">
                Detail
              </button>
              <button className="flex-1 rounded border border-slate-300 bg-slate-50 px-3 py-1 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100">
                Kelola
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="font-semibold text-slate-900">Pengantar Basis Data</div>
            <div className="mt-1 text-xs text-slate-500">Penulis: Dr. Meyer</div>
            <div className="text-xs text-slate-500">Kategori: Teknologi</div>
            <div className="mt-1 text-sm text-red-600">Habis: 0/5</div>
            <div className="mt-3 flex gap-2">
              <button className="flex-1 rounded border border-slate-300 px-3 py-1 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50">
                Detail
              </button>
              <button className="flex-1 rounded border border-slate-300 bg-slate-50 px-3 py-1 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100">
                Kelola
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="font-semibold text-slate-900">Sistem Informasi Manajemen</div>
            <div className="mt-1 text-xs text-slate-500">Penulis: Gerardo Andos</div>
            <div className="text-xs text-slate-500">Kategori: Manajemen</div>
            <div className="mt-1 text-sm text-emerald-600">Tersedia: 6/10</div>
            <div className="mt-3 flex gap-2">
              <button className="flex-1 rounded border border-slate-300 px-3 py-1 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50">
                Detail
              </button>
              <button className="flex-1 rounded border border-slate-300 bg-slate-50 px-3 py-1 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100">
                Kelola
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="font-semibold text-slate-900">Struktur Data & Algoritma</div>
            <div className="mt-1 text-xs text-slate-500">Penulis: S. Kartanegara</div>
            <div className="text-xs text-slate-500">Kategori: Teknologi</div>
            <div className="mt-1 text-sm text-emerald-600">Tersedia: 9/10</div>
            <div className="mt-3 flex gap-2">
              <button className="flex-1 rounded border border-slate-300 px-3 py-1 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50">
                Detail
              </button>
              <button className="flex-1 rounded border border-slate-300 bg-slate-50 px-3 py-1 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100">
                Kelola
              </button>
            </div>
          </div>
        </div>

        <h2 className="pt-2 text-lg font-bold tracking-tight text-slate-900">
          Aktivitas Peminjaman Terbaru
        </h2>

        <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-sm">
          <div className="pb-2">Ahmad Rizky meminjam &quot;Pemrograman Web Modern&quot;</div>
          <div className="py-2">Siti Aminah mengembalikan &quot;Basis Data&quot;</div>
          <div className="pt-2">Budi Santoso meminjam &quot;Kecerdasan Buatan&quot;</div>
        </div>

        <h2 className="pt-2 text-lg font-bold tracking-tight text-slate-900">
          Pengingat Jatuh Tempo
        </h2>

        <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-sm">
          <div className="divide-y divide-slate-100">
            <div className="pb-2 text-red-600">Rian - &quot;Algoritma&quot; (Telat 3 Hari)</div>
            <div className="py-2 text-red-600">Dina - &quot;Sistem Informasi&quot; (Telat 2 Hari)</div>
            <div className="pt-2 text-amber-600">Hendra - &quot;Basis Data&quot; (Jatuh Tempo Hari Ini)</div>
          </div>
          <button
            type="button"
            className="mt-3 w-full rounded border border-slate-300 bg-slate-50 px-3 py-1.5 text-sm font-medium text-blue-600 transition-colors hover:bg-slate-100"
          >
            Kirim Pengingat Masal
          </button>
        </div>
      </div>
    </div>
  )
}