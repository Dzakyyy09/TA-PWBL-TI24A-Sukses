import React from 'react'

export default function page() {
  return (
    <div className="min-h-screen w-full bg-white p-6">
      <div className="flex w-full flex-row items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Daftar Anggota</h1>
          <p className="text-sm text-slate-500 mt-1">
            Kelola data anggota, kartu perpustakaan, dan riwayat sirkulasi
          </p>
        </div>
        
          
          <button
          type="button"
          className="shrink-0 whitespace-nowrap bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
        >
          + Tambah Anggota Baru
        </button>

        <input
          type="text"
          placeholder="Cari nama, NISN/NIM, email, atau nomor kartu..."
          className="w-full sm:w-96 px-3.5 py-2 text-sm text-slate-900 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
          >
            Aktif (385)
          </button>
          <button
            type="button"
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
          >
            Nonaktif (20)
          </button>
          <button
            type="button"
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
          >
            Suspended (15)
          </button>
          
        </div>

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
            Menampilkan <span className="font-medium text-slate-700">1–3</span> dari{' '}
            <span className="font-medium text-slate-700">420</span> anggota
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
    

  )
}
