"use client";

import { useState } from "react";

export default function AbsensiPage() {
  const [isLogin, setIsLogin] = useState(false);
  const [formData, setFormData] = useState({
    nama: "",
    kelas: "",
    status: "",
    keterangan: "",
  });
  const [dataPresensi, setDataPresensi] = useState([
    { nama: "", kelas: "", status: "", keterangan: "" },
  ]);

  // Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLogin(true);
  };

  // Input Form
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit Form
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDataPresensi([...dataPresensi, formData]);
    setFormData({ nama: "", kelas: "", status: "", keterangan: "" });
    alert("✅ Sukses! Data presensi telah disimpan.");
  };

  // Hitung kehadiran
  const total = dataPresensi.length;
  const hadir = dataPresensi.filter((d) => d.status === "Hadir").length;
  const izin = dataPresensi.filter((d) => d.status === "Izin").length;
  const sakit = dataPresensi.filter((d) => d.status === "Sakit").length;
  const alpha = dataPresensi.filter((d) => d.status === "Alpha").length;
  const persentase = total > 0 ? ((hadir / total) * 100).toFixed(1) : 0;

  // Jika belum login
  if (!isLogin) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <form
          onSubmit={handleLogin}
          className="bg-white p-8 rounded-lg shadow-lg w-96"
        >
          <h2 className="text-2xl font-bold mb-6 text-center text-black">
            Login
          </h2>
          <input
            type="text"
            placeholder="Username"
            required
            className="w-full border border-gray-300 rounded-md p-2 mb-4 text-black"
          />
          <input
            type="password"
            placeholder="Password"
            required
            className="w-full border border-gray-300 rounded-md p-2 mb-6 text-black"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            Masuk
          </button>
        </form>
      </div>
    );
  }

  // Jika sudah login
  return (
    <div className="min-h-screen bg-gray-50 text-black p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">
        📋 Sistem Absensi Siswa
      </h1>

      {/* Persentase Kehadiran */}
      <div className="bg-white p-4 rounded-lg shadow-md mb-6 text-center">
        <h2 className="text-xl font-semibold mb-2">Persentase Kehadiran</h2>
        <p className="text-3xl font-bold text-green-600">{persentase}%</p>
      </div>

      {/* Form Presensi */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md mb-6"
      >
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Form Presensi
        </h2>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Nama Lengkap</label>
          <input
            type="text"
            name="nama"
            value={formData.nama}
            onChange={handleChange}
            placeholder="Masukkan nama lengkap"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-black focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Kelas</label>
          <select
            name="kelas"
            value={formData.kelas}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-black focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="">Pilih Kelas</option>
            <option>XI RPL</option>
            <option>XI TKJ</option>
            <option>XI PG</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">
            Status Kehadiran
          </label>
          <div className="flex gap-4 text-sm">
            {["Hadir", "Izin", "Sakit", "Alpha"].map((status) => (
              <label key={status} className=" text-black flex items-center gap-2">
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

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Keterangan</label>
          <textarea
            name="keterangan"
            value={formData.keterangan}
            onChange={handleChange}
            placeholder="Tulis keterangan tambahan (jika ada)"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-black focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          Simpan Presensi
        </button>
      </form>

      {/* Tabel Presensi */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Data Presensi Hari Ini
        </h2>
        <table className="w-full border border-gray-300 border-collapse text-sm">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="border border-gray-300 px-4 py-2">Nama</th>
              <th className="border border-gray-300 px-4 py-2">Kelas</th>
              <th className="border border-gray-300 px-4 py-2">Status</th>
              <th className="border border-gray-300 px-4 py-2">Keterangan</th>
            </tr>
          </thead>
          <tbody>
            {dataPresensi.map((row, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">{row.nama}</td>
                <td className="border border-gray-300 px-4 py-2">
                  {row.kelas}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {row.status}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {row.keterangan}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Rekap Bulanan */}
      <div className="bg-white p-6 rounded-lg shadow-md text-black">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Rekap Bulanan
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="p-4 bg-green-100 rounded-md">
            <p className="font-bold text-green-700">Hadir</p>
            <p className="text-lg font-semibold text-black">{hadir}</p>
          </div>
          <div className="p-4 bg-yellow-100 rounded-md">
            <p className="font-bold text-yellow-700">Izin</p>
            <p className="text-lg font-semibold text-black">{izin}</p>
          </div>
          <div className="p-4 bg-blue-100 rounded-md">
            <p className="font-bold text-blue-700">Sakit</p>
            <p className="text-lg font-semibold text-black">{sakit}</p>
          </div>
          <div className="p-4 bg-red-100 rounded-md">
            <p className="font-bold text-red-700">Alpha</p>
            <p className="text-lg font-semibold text-black">{alpha}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
