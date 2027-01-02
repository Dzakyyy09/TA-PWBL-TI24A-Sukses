'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const menus = [
  { href: '/', label: 'Beranda' },
  { href: '/katalogbuku', label: 'Katalog Buku' },
  { href: '/peminjaman', label: 'Peminjaman' },
  { href: '/anggota', label: 'Anggota' },
  { href: '/denda', label: 'Denda & Pengembalian' },
  { href: '/laporan', label: 'Laporan' },
  { href: '/pengaturan', label: 'Pengaturan' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex w-60 shrink-0 flex-col justify-between bg-slate-900 p-4 text-slate-300">
      <div>
        <div className="mb-6 px-2 text-lg font-bold text-white">
          Perpustakaan Web
        </div>

        <nav className="space-y-1 text-sm font-medium">
          {menus.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href)

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`block rounded-lg px-3 py-2 transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'hover:bg-slate-800 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="border-t border-slate-800 pt-3 px-2 text-xs">
        <div className="font-semibold text-white">Dzaky</div>
        <div className="text-slate-400">Pustakawan / Admin</div>
      </div>
    </aside>
  )
}