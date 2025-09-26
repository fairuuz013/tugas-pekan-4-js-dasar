// // menyimpan
// localStorage.setItem('nama', 'budi')
// localStorage.setItem('umur', 20)

// // mengambil
// localStorage.getItem('nama')
// localStorage.getItem('umur')

// // menghapus
// localStorage.removeItem('nama')

// // menghapus semua
// localStorage.clear()


// // Simpan array
// let fruits = ["apel", "mangga", "pisang"];
// localStorage.setItem("buah", JSON.stringify(fruits));

// // Ambil array
// let data = JSON.parse(localStorage.getItem("buah"));
// console.log(data[0]); // apel







// ==========================
// 1. MENYIMPAN DATA
// ==========================

// nyimpen data ke localStorage dengan key = "nama" dan value = "budi"
// kegunaan: misalnya kita mau simpen nama user biar nanti pas buka web lagi,
// namanya masih ada tanpa harus isi ulang
localStorage.setItem('nama', 'budi')

// nyimpen data dengan key = "umur" dan value = 20
// kegunaan: bisa dipake buat simpen data kecil kayak umur, tema web (dark/light mode),
// atau settingan user lain
localStorage.setItem('umur', 20)


// ==========================
// 2. MENGAMBIL DATA
// ==========================

// ambil data dengan key "nama", hasilnya "budi"
// kegunaan: misalnya buat nampilin pesan "Halo, budi!" pas user buka web
localStorage.getItem('nama')

// ambil data dengan key "umur", hasilnya "20" (string)
// kegunaan: bisa dipake buat logika program, misal kalo umur < 18 tampilkan peringatan
localStorage.getItem('umur')


// ==========================
// 3. MENGHAPUS DATA
// ==========================

// hapus data dengan key "nama"
// kegunaan: dipake kalo ada data yg udah nggak relevan, misalnya user ganti nama
localStorage.removeItem('nama')

// hapus semua data di localStorage
// kegunaan: sering dipake pas user logout, biar semua data pribadi hilang dari browser
localStorage.clear()


// ==========================
// 4. MENYIMPAN ARRAY
// ==========================

// bikin array biasa
let fruits = ["apel", "mangga", "pisang"]

// simpen array ke localStorage (harus diubah ke string dulu pakai JSON.stringify)
// kegunaan: bisa dipake buat nyimpen list barang di keranjang belanja, 
// atau data sederhana yang sering dipake di web
localStorage.setItem("buah", JSON.stringify(fruits))


// ==========================
// 5. MENGAMBIL ARRAY
// ==========================

// ambil data array yang udah disimpen
// kegunaan: biar data yang kita simpen sebelumnya bisa dipake lagi
let data = JSON.parse(localStorage.getItem("buah"))

// cek isi array
console.log(data) // ["apel", "mangga", "pisang"]

// ambil item pertama dari array
// kegunaan: bisa dipake buat nampilin data tertentu di UI, contoh: produk pertama di keranjang
console.log(data[0]) // apel

//===========================================================
// ⚡ Singkatnya, kegunaan localStorage:

// Nyimpen data kecil di browser biar nggak ilang walau web ditutup.
// (beda sama sessionStorage yg ilang pas browser ditutup).

// Cocok buat:

// Simpen nama user / preferensi tema (dark/light)

// Simpen status login sementara

// Simpen keranjang belanja di e-commerce

// Simpen progress game di browser
//===========================================================