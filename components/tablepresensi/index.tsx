"use client"; // agar interaktif

import { useState } from "react";

export default function PresensiPage() {
  const [formData, setFormData] = useState({
    nama: "",
    kelas: "",
    status: "",
    keterangan: "",
  });

  const [dataPresensi, setDataPresensi] = useState([
    { nama: "Ilona Rahmawati", kelas: "XI RPL", status: "Hadir", keterangan: "-" },
    { nama: "Dewi Lestari", kelas: "XI RPL", status: "Izin", keterangan: "Ke dokter" },
  ]);

  // menangani perubahan input
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // menangani submit form
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.nama || !formData.kelas || !formData.status) {
      alert("Harap isi semua field terlebih dahulu!");
      return;
    }

    setDataPresensi([...dataPresensi, formData]); // tambahkan ke tabel
    setFormData({ nama: "", kelas: "", status: "", keterangan: "" }); // reset form
    alert("Sukses");
  };

  return (
    <div className="bg-gray-100 min-h-screen p-6 flex flex-col items-center">
      {/* FORM PRESENSI */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md mb-10 w-full max-w-lg"
      >
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Form Presensi</h2>

        {/* Nama */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-black mb-1">
            Nama Lengkap
          </label>
          <input
            type="text"
            name="nama"
            value={formData.nama}
            onChange={handleChange}
            placeholder="Masukkan nama lengkap"
            className="text-black w-full border border-gray-400 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Kelas */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-black mb-1">Kelas</label>
          <select
            name="kelas"
            value={formData.kelas}
            onChange={handleChange}
            className="text-black w-full border border-gray-400 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="">Pilih Kelas</option>
            <option>XI RPL</option>
            <option>XI TKJ</option>
            <option>XI PG</option>
          </select>
        </div>

        {/* Status */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-black mb-2">
            Status Kehadiran
          </label>
          <div className="flex gap-4 text-black text-sm">
            {["Hadir", "Izin", "Sakit", "Alpha"].map((status) => (
              <label key={status} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="status"
                  value={status}
                  checked={formData.status === status}
                  onChange={handleChange}
                />
                <span>{status}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Keterangan */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-black mb-1">
            Keterangan
          </label>
          <textarea
            name="keterangan"
            value={formData.keterangan}
            onChange={handleChange}
            placeholder="Tulis keterangan tambahan (jika ada)"
            className="text-black w-full border border-gray-400 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Tombol Simpan */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Simpan Presensi
        </button>
      </form>

      {/* TABEL PRESENSI */}
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-4xl">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Data Presensi Hari Ini
        </h2>
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-100 text-left text-gray-700">
              <th className="border border-gray-500 px-4 py-2">Nama</th>
              <th className="border border-gray-500 px-4 py-2">Kelas</th>
              <th className="border border-gray-500 px-4 py-2">Status</th>
              <th className="border border-gray-500 px-4 py-2">Keterangan</th>
            </tr>
          </thead>
          <tbody>
            {dataPresensi.map((row, i) => (
              <tr key={i} className="hover:bg-blue-50 transition-colors">
                <td className="border border-gray-400 px-4 py-2 text-gray-800">{row.nama}</td>
                <td className="border border-gray-400 px-4 py-2 text-gray-800">{row.kelas}</td>
                <td className="border border-gray-400 px-4 py-2 text-gray-800">{row.status}</td>
                <td className="border border-gray-400 px-4 py-2 text-gray-800">{row.keterangan}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
