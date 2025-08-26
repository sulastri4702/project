import React, { useState } from "react";
import axios from "axios";
import useSWR, { mutate } from "swr";

// fetcher SWR
const fetcher = (url) => axios.get(url).then((res) => res.data);

const DaftarBarang = () => {
  const { data, error } = useSWR("http://localhost:8000/barang", fetcher);

  const [namaBarang, setNamaBarang] = useState("");
  const [harga, setHarga] = useState("");
  const [stok, setStok] = useState("");
  const [editId, setEditId] = useState(null);

  const handleTambah = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`http://localhost:8000/barang/${editId}`, {
          nama_barang: namaBarang,
          harga: parseInt(harga),
          stok: parseInt(stok),
        });
        alert("Barang berhasil diperbarui ✏️");
        setEditId(null);
      } else {
        await axios.post("http://localhost:8000/barang", {
          nama_barang: namaBarang,
          harga: parseInt(harga),
          stok: parseInt(stok),
        });
        alert("Barang berhasil ditambahkan ✅");
      }
      setNamaBarang("");
      setHarga("");
      setStok("");
      mutate("http://localhost:8000/barang");
    } catch (err) {
      console.error(err);
      alert("Gagal menyimpan data ❌");
    }
  };

  const handleDelete = async (id_barang) => {
    if (!window.confirm("Yakin ingin menghapus barang ini? 🗑️")) return;
    try {
      await axios.delete(`http://localhost:8000/barang/${id_barang}`);
      mutate("http://localhost:8000/barang");
      alert("Barang berhasil dihapus 🗑️");
    } catch (err) {
      console.error(err);
      alert("Gagal menghapus barang ❌");
    }
  };

  const handleEdit = (barang) => {
    setEditId(barang.id_barang);
    setNamaBarang(barang.nama_barang);
    setHarga(barang.harga);
    setStok(barang.stok);
  };

  if (error)
    return (
      <div className="text-red-500 p-4 font-semibold text-center">
        Gagal memuat data.
      </div>
    );
  if (!data)
    return (
      <div className="p-4 text-gray-500 font-semibold text-center">
        Sedang memuat...
      </div>
    );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">
        Aplikasi Daftar Barang
      </h2>

      {/* FORM TAMBAH / EDIT */}
      <form
        onSubmit={handleTambah}
        className="mb-6 bg-white p-6 rounded-xl shadow-lg flex flex-wrap gap-4 justify-center"
      >
        <input
          type="text"
          placeholder="Nama Barang"
          value={namaBarang}
          onChange={(e) => setNamaBarang(e.target.value)}
          className="border border-gray-300 p-2 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <input
          type="number"
          placeholder="Harga"
          value={harga}
          onChange={(e) => setHarga(e.target.value)}
          className="border border-gray-300 p-2 rounded-lg w-32 focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <input
          type="number"
          placeholder="Stok"
          value={stok}
          onChange={(e) => setStok(e.target.value)}
          className="border border-gray-300 p-2 rounded-lg w-32 focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <button
          type="submit"
          className={`${
            editId
              ? "bg-yellow-500 hover:bg-yellow-600"
              : "bg-blue-600 hover:bg-blue-700"
          } text-white px-6 py-2 rounded-lg font-semibold shadow-md`}
        >
          {editId ? "✏️ Update" : "+ Tambah"}
        </button>
        {editId && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setNamaBarang("");
              setHarga("");
              setStok("");
            }}
            className="bg-gray-400 text-white px-6 py-2 rounded-lg hover:bg-gray-500 shadow-md"
          >
            Batal
          </button>
        )}
      </form>

      {/* TABEL */}
      <div className="overflow-x-auto rounded-xl shadow-lg bg-white">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="py-3 px-4 text-left">No</th>
              <th className="py-3 px-4 text-left">ID Barang</th>
              <th className="py-3 px-4 text-left">Nama Barang</th>
              <th className="py-3 px-4 text-left">Harga</th>
              <th className="py-3 px-4 text-left">Stok</th>
              <th className="py-3 px-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {data.map((barang, index) => (
              <tr
                key={barang.id_barang}
                className="hover:bg-blue-50 transition-colors duration-200"
              >
                <td className="py-2 px-4">{index + 1}</td>
                <td className="py-2 px-4">{barang.id_barang}</td>
                <td className="py-2 px-4">{barang.nama_barang}</td>
                <td className="py-2 px-4 font-mono">
                  Rp {Number(barang.harga).toLocaleString()}
                </td>
                <td className="py-2 px-4">{barang.stok}</td>
                <td className="py-2 px-4 text-center flex gap-2 justify-center">
                  <button
                    onClick={() => handleEdit(barang)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded-lg hover:bg-yellow-600 shadow-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(barang.id_barang)}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 shadow-sm"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DaftarBarang;
