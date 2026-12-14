import React from 'react'

export default function page() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Katalog Buku</h1>
      <p className="text-sm text-gray-500">Daftar koleksi buku perpustakaan</p>
    <div className="mt-6">
        <input
          type="text"
          placeholder="Cari judul, penulis, kategori, atau ISBN..."
        />
      </div>
    </div>
  )
}
