"use client"; // interaktif
import { useState } from "react";

// Struktur data presensi
type Presensi = {
  nama: string;
  kelas: string;
  status: string;
  keterangan: string;
};

export default function PresensiPage() {
  // STATE LOGIN
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ username: "", password: "" });

  // STATE PRESENSI
  const [formData, setFormData] = useState<Presensi>({
    nama: "",
    kelas: "",
    status: "",
    keterangan: "",
  });

  const [dataPresensi, setDataPresensi] = useState<Presensi[]>([
    { nama: "", kelas: "", status: "", keterangan: "" },
    
  ]);

  // === LOGIN ===
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginData.username === "angka" && loginData.password === "123") {
      setIsLoggedIn(true);
      alert("Login berhasil ✅");
    } else {
      alert("Username atau password salah!");
    }
  };

  // === FORM PRESENSI ===
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nama || !formData.kelas || !formData.status) {
      alert("Harap isi semua field!");
      return;
    }
    setDataPresensi([...dataPresensi, formData]);
    setFormData({ nama: "", kelas: "", status: "", keterangan: "" });
    alert("Sukses");
  };

  // === REKAP BULANAN & PERSENTASE ===
  const total = dataPresensi.length;
  const count = (status: string) =>
    dataPresensi.filter((d) => d.status === status).length;

  const hadir = count("Hadir");
  const izin = count("Izin");
  const sakit = count("Sakit");
  const alpha = count("Alpha");

  const persenHadir = total ? Math.round((hadir / total) * 100) : 0;

  // === LOGIN PAGE ===
  if (!isLoggedIn) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-sky-200">
        <form
          onSubmit={handleLogin}
          className="bg-white text-black p-6 rounded-lg shadow-md w-full max-w-sm"
        >
          <h2 className="text-xl font-bold mb-4 text-gray-800 text-center">
            Login
          </h2>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Username
            </label>
            <input
              type="text"
              name="username"
              value={loginData.username}
              onChange={(e) =>
                setLoginData({ ...loginData, username: e.target.value })
              }
              className="w-full border border-gray-400 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Masukkan username"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={loginData.password}
              onChange={(e) =>
                setLoginData({ ...loginData, password: e.target.value })
              }
              className="w-full border border-gray-400 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Masukkan password"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>
      </div>
    );
  }

  // === DASHBOARD PAGE ===
  return (
    <div className="bg-sky-200 min-h-screen p-6 flex flex-col items-center">
      {/* ===== FORM PRESENSI ===== */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md mb-20 w-full max-w-lg"
      >
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Form Presensi
        </h2>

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
          <label className="block text-sm font-medium text-black mb-1">
            Kelas
          </label>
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
          className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Simpan Presensi
        </button>
      </form>

      {/* ===== REKAP BULANAN ===== */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-10 w-full max-w-4xl">
        <h2 className="text-xl font-semibold mb-4 text-black">
          Rekap Bulanan
        </h2>
        <div className="text-gray-500 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="p-4 bg-green-100 rounded-md">
            <p className="font-bold text-green-700">Hadir</p>
            <p className="text-lg font-semibold">{hadir}</p>
          </div>
          <div className="p-4 bg-yellow-100 rounded-md">
            <p className="font-bold text-yellow-700">Izin</p>
            <p className="text-lg font-semibold">{izin}</p>
          </div>
          <div className="p-4 bg-blue-100 rounded-md">
            <p className="font-bold text-blue-700">Sakit</p>
            <p className="text-lg font-semibold">{sakit}</p>
          </div>
          <div className="p-4 bg-red-100 rounded-md">
            <p className="font-bold text-red-700">Alpha</p>
            <p className="text-lg font-semibold">{alpha}</p>
          </div>
        </div>
      </div>

      {/* ===== PERSENTASE KEHADIRAN ===== */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-10 w-full max-w-4xl">
        <h2 className="text-xl font-semibold mb-2 text-gray-800">
          Persentase Kehadiran
        </h2>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className="bg-green-500 h-4 rounded-full transition-all"
            style={{ width: `${persenHadir}%` }}
          ></div>
        </div>
        <p className="text-sm mt-2 text-gray-700">{persenHadir}% Hadir</p>
      </div>

      {/* ===== DATA PRESENSI ===== */}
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
                <td className="border border-gray-400 px-4 py-2 text-gray-800">
                  {row.nama}
                </td>
                <td className="border border-gray-400 px-4 py-2 text-gray-800">
                  {row.kelas}
                </td>
                <td className="border border-gray-400 px-4 py-2 text-gray-800">
                  {row.status}
                </td>
                <td className="border border-gray-400 px-4 py-2 text-gray-800">
                  {row.keterangan}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
