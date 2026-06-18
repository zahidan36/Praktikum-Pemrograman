// ==========================================
// 1. STRUKTUR NODE (Gaya Prosedural C++)
// ==========================================
class PasienNode {
    constructor(nama, usia, urgensi) {
        this.nama = nama;
        this.usia = usia;
        this.urgensi = parseInt(urgensi);
        this.next = null; 
    }
}

// Pointer Global Linked List
let head = null;
let tail = null;

// ARRAY GLOBAL: Berfungsi sebagai "Database" Riwayat Semua Pasien yang Pernah Mendaftar
let riwayatDatabasePasien = [];

// ==========================================
// 2. OPERASI 1: TAMBAH DATA (Insert Tail)
// ==========================================
function tambahPasien(nama, usia, urgensi) {
    const nodeBaru = new PasienNode(nama, usia, urgensi);

    // A. Masukkan ke struktur Linked List untuk sistem antrean aktif
    if (head === null) {
        head = nodeBaru;
        tail = nodeBaru;
    } else {
        tail.next = nodeBaru;
        tail = nodeBaru;
    }

    // B. OTOMATIS SIMPAN KE DATABASE RIWAYAT (Untuk Excel)
    let teksUrgensi = "";
    if (parseInt(urgensi) === 1) teksUrgensi = "Gawat Darurat (Merah)";
    else if (parseInt(urgensi) === 2) teksUrgensi = "Darurat Ringan (Kuning)";
    else teksUrgensi = "Biasa (Hijau)";

    // Mengambil waktu pendaftaran secara real-time
    let waktuSekarang = new Date().toLocaleString('id-ID');

    // Simpan objek data ke dalam array riwayat
    riwayatDatabasePasien.push({
        "Waktu Registrasi": waktuSekarang,
        "Nama Pasien": nama,
        "Usia (Tahun)": parseInt(usia),
        "Status Urgensi": teksUrgensi
    });

    tampilkanData();
}

// ==========================================
// 3. OPERASI 2: PANGGIL DATA (Delete Head)
// ==========================================
function panggilPasien() {
    if (head === null) {
        alert("Antrean kosong! Tidak ada pasien yang bisa dipanggil.");
        return;
    }

    const temp = head;
    let infoKuota = temp.urgensi === 3 ? "[PANGGILAN KUOTA HIJAU]" : "[PANGGILAN PRIORITAS]";
    
    alert(`${infoKuota}\nMemanggil Pasien: ${temp.nama} (Usia: ${temp.usia} Thn)`);

    head = head.next;
    if (head === null) {
        tail = null;
    }

    tampilkanData();
}

// ==========================================
// 4. OPERASI 3: BATALKAN DATA (Delete Spesifik)
// ==========================================
function cancelPasien(namaPasien) {
    if (head === null) return;

    if (head.nama === namaPasien) {
        head = head.next;
        if (head === null) tail = null;
        tampilkanData();
        return;
    }

    let curr = head;
    let prev = null;
    while (curr !== null && curr.nama !== namaPasien) {
        prev = curr;
        curr = curr.next;
    }

    if (curr !== null) {
        prev.next = curr.next;
        if (curr === tail) {
            tail = prev;
        }
    }
    tampilkanData();
}

function sambungNodeKeList(node) {
    node.next = null;
    if (head === null) {
        head = node;
        tail = node;
    } else {
        tail.next = node;
        tail = node;
    }
}

// ==========================================
// 5. OPERASI 4: SORTING ADIL (Kuota 3:1)
// ==========================================
function urutkanUrgensi() {
    if (head === null || head.next === null) {
        alert("Antrean terlalu sedikit untuk diurutkan.");
        return;
    }

    let listUrgen = []; 
    let listBiasa = []; 

    let curr = head;
    while (curr !== null) {
        if (curr.urgensi === 1 || curr.urgensi === 2) {
            listUrgen.push(curr);
        } else {
            listBiasa.push(curr);
        }
        curr = curr.next;
    }

    for (let i = 0; i < listUrgen.length - 1; i++) {
        for (let j = 0; j < listUrgen.length - i - 1; j++) {
            if (listUrgen[j].urgensi > listUrgen[j + 1].urgensi) {
                let temp = listUrgen[j];
                listUrgen[j] = listUrgen[j + 1];
                listUrgen[j + 1] = temp;
            }
        }
    }

    head = null;
    tail = null;

    let indeksUrgen = 0;
    let indeksBiasa = 0;
    let counterUrgenBerturut = 0;

    while (indeksUrgen < listUrgen.length || indeksBiasa < listBiasa.length) {
        if (counterUrgenBerturut === 3 && indeksBiasa < listBiasa.length) {
            sambungNodeKeList(listBiasa[indeksBiasa]);
            indeksBiasa++;
            counterUrgenBerturut = 0; 
        } 
        else if (indeksUrgen < listUrgen.length) {
            sambungNodeKeList(listUrgen[indeksUrgen]);
            indeksUrgen++;
            counterUrgenBerturut++;
        } 
        else if (indeksBiasa < listBiasa.length) {
            sambungNodeKeList(listBiasa[indeksBiasa]);
            indeksBiasa++;
        }
    }

    alert("Antrean disusun ulang!\nAturan: Merah > Kuning > Waktu Datang > Kuota 3:1.");
    tampilkanData();
}

// ==========================================
// 6. OPERASI 5: TRAVERSAL (Visualisasi Web)
// ==========================================
function tampilkanData() {
    const container = document.getElementById("containerAntrean");
    container.innerHTML = ""; 

    if (head === null) {
        container.innerHTML = '<p class="empty-text">Belum ada pasien di dalam antrean.</p>';
        return;
    }

    let curr = head;
    let nomorUrut = 1;
    while (curr !== null) {
        let teksUrgensi = "";
        if (curr.urgensi === 1) teksUrgensi = "Gawat Darurat";
        else if (curr.urgensi === 2) teksUrgensi = "Darurat Ringan";
        else teksUrgensi = "Biasa";

        const nodeDiv = document.createElement("div");
        nodeDiv.className = `patient-node urgensi-${curr.urgensi}`;
        nodeDiv.innerHTML = `
            <span style="font-size:0.8rem; background:rgba(0,0,0,0.3); padding:2px 6px; border-radius:3px;">No. ${nomorUrut}</span>
            <div style="flex-grow: 1; margin-left: 15px;">
                <h3>${curr.nama}</h3>
                <p>Usia: ${curr.usia} Thn | <strong>${teksUrgensi}</strong></p>
            </div>
            <button class="btn-delete-item" onclick="cancelPasien('${curr.nama}')">Batalkan</button>
        `;

        container.appendChild(nodeDiv);
        curr = curr.next; 
        nomorUrut++;
    }
}

// ==========================================
// 7. FUNGSI LOGIKA EKSPOR KE EXCEL (SHEETJS)
// ==========================================
function unduhLaporanExcel() {
    if (riwayatDatabasePasien.length === 0) {
        alert("Belum ada data pasien yang terdaftar di sistem riwayat!");
        return;
    }

    // A. Membuat Worksheet baru dari array objek database kita
    const worksheet = XLSX.utils.json_to_sheet(riwayatDatabasePasien);
    
    // B. Membuat Workbook (file excel utuh) baru yang kosong
    const workbook = XLSX.utils.book_new();
    
    // C. Memasukkan worksheet data pasien ke dalam workbook dengan nama tab "Riwayat UGD"
    XLSX.utils.book_append_sheet(workbook, worksheet, "Riwayat UGD");
    
    // D. Perintah mengunduh file .xlsx ke laptop user
    XLSX.writeFile(workbook, "Laporan_Riwayat_Pasien_UGD.xlsx");
}

// ==========================================
// 8. EVENT LISTENER TOMBOL WEB
// ==========================================
document.getElementById("formPasien").addEventListener("submit", function(e) {
    e.preventDefault(); 
    const nama = document.getElementById("nama").value;
    const usia = document.getElementById("usia").value;
    const urgensi = document.getElementById("urgensi").value;

    tambahPasien(nama, usia, urgensi);
    document.getElementById("formPasien").reset();
});

document.getElementById("btnPanggil").addEventListener("click", function() {
    panggilPasien();
});

document.getElementById("btnUrutkan").addEventListener("click", function() {
    urutkanUrgensi();
});

// Menghubungkan tombol baru dengan fungsi Excel
document.getElementById("btnExcel").addEventListener("click", function() {
    unduhLaporanExcel();
});