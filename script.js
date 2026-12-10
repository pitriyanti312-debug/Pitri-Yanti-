
// Menyimpan data siswa
let dataSiswa = JSON.parse(localStorage.getItem("dataSiswa")) || [];

// Menampilkan halaman
function showPage(page) {
    const pages = document.querySelectorAll(".page");

    pages.forEach(function(item) {
        item.style.display = "none";
    });

    document.getElementById(page).style.display = "block";

    if (page === "data") {
        tampilkanData();
    }

    updateTotal();
}

// Menyimpan data ke Local Storage
function simpanLocal() {
    localStorage.setItem("dataSiswa", JSON.stringify(dataSiswa));
}

// Menampilkan data siswa
function tampilkanData() {
    const tabel = document.getElementById("tabelSiswa");
    const keyword = document.getElementById("search").value.toLowerCase();

    tabel.innerHTML = "";

    const hasil = dataSiswa.filter(function(siswa) {
        return siswa.nama.toLowerCase().includes(keyword) ||
               siswa.nim.toLowerCase().includes(keyword) ||
               siswa.kelas.toLowerCase().includes(keyword);
    });

    hasil.forEach(function(siswa) {
        const index = dataSiswa.indexOf(siswa);

        tabel.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${siswa.nama}</td>
                <td>${siswa.nim}</td>
                <td>${siswa.kelas}</td>
                <td>
                    <button onclick="editSiswa(${index})"
                        style="background:orange;color:white;">
                        Edit
                    </button>

                    <button onclick="hapusSiswa(${index})"
                        style="background:red;color:white;">
                        Hapus
                    </button>
                </td>
            </tr>
        `;
    });

    if (hasil.length === 0) {
        tabel.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center;">
                    Data siswa tidak ditemukan
                </td>
            </tr>
        `;
    }

    updateTotal();
}

// Menambahkan data siswa
document.getElementById("formSiswa").addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const nim = document.getElementById("nim").value.trim();
    const kelas = document.getElementById("kelas").value.trim();

    if (!nama || !nim || !kelas) {
        alert("Semua data harus diisi!");
        return;
    }

    const nimAda = dataSiswa.some(function(siswa) {
        return siswa.nim === nim;
    });

    if (nimAda) {
        alert("NIM sudah terdaftar!");
        return;
    }

    dataSiswa.push({
        nama: nama,
        nim: nim,
        kelas: kelas
    });

    simpanLocal();

    document.getElementById("formSiswa").reset();

    updateTotal();

    alert("Data siswa berhasil disimpan!");

    showPage("data");
});

// Mengedit data siswa
function editSiswa(index) {
    const siswa = dataSiswa[index];

    const namaBaru = prompt("Masukkan nama baru:", siswa.nama);
    if (namaBaru === null) return;

    const nimBaru = prompt("Masukkan NIM baru:", siswa.nim);
    if (nimBaru === null) return;

    const kelasBaru = prompt("Masukkan kelas baru:", siswa.kelas);
    if (kelasBaru === null) return;

    if (!namaBaru.trim() || !nimBaru.trim() || !kelasBaru.trim()) {
        alert("Data tidak boleh kosong!");
        return;
    }

    const nimDipakai = dataSiswa.some(function(item, i) {
        return item.nim === nimBaru.trim() && i !== index;
    });

    if (nimDipakai) {
        alert("NIM sudah digunakan siswa lain!");
        return;
    }

    dataSiswa[index] = {
        nama: namaBaru.trim(),
        nim: nimBaru.trim(),
        kelas: kelasBaru.trim()
    };

    simpanLocal();
    tampilkanData();

    alert("Data berhasil diperbarui!");
}

// Menghapus data siswa
function hapusSiswa(index) {
    const konfirmasi = confirm("Apakah Anda yakin ingin menghapus data ini?");

    if (konfirmasi) {
        dataSiswa.splice(index, 1);

        simpanLocal();
        tampilkanData();

        alert("Data berhasil dihapus!");
    }
}

// Menghitung total siswa
function updateTotal() {
    document.getElementById("totalSiswa").textContent = dataSiswa.length;
}

// Menampilkan halaman dashboard saat pertama dibuka
document.addEventListener("DOMContentLoaded", function() {
    updateTotal();
    showPage("dashboard");
});
