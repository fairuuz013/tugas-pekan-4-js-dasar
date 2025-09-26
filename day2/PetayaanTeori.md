Bagian A – Teori Validasi Form (Versi Super Simple)
1) Fungsi required

required itu kayak bilang: "Eh, kotak ini harus diisi dulu ya, nggak boleh kosong."
Kalau lo pencet tombol kirim tapi kotaknya kosong → bakal ditolak.

2) Fungsi pattern buat email

pattern itu kayak bikin aturan main.
Misalnya: "Harus ada tanda @ di dalam isian."
Jadi kalau lo ngetik "budi" → salah ❌
Kalau ngetik "budi@gmail.com
" → benar ✅

3) Bedanya min sama minlength

min = buat angka/tanggal → angka minimal yang boleh diisi.
Contoh: umur minimal 18.

minlength = buat teks → jumlah huruf minimal yang harus diketik.
Contoh: password minimal 8 huruf.

4) Cara mencegah form reload

Biasanya kalau form dikirim → halaman otomatis reload.
Kalau mau dicegah, ada cara khusus biar halaman nggak refresh, tapi isian tetap bisa dicek.

5) Bedanya validasi HTML dan JavaScript

HTML = aturan otomatis dari browser. Gampang, tinggal tambah atribut.

JavaScript = aturan buatan kita sendiri, lebih fleksibel, bisa bikin cek aneh-aneh sesuai kebutuhan.

📝 Ringkasannya:

required = wajib isi.

pattern = bikin aturan sendiri.

min = angka/tanggal minimal.

minlength = huruf minimal.

prevent reload = cegah halaman refresh.

HTML validasi = otomatis, simpel.

JS validasi = custom, fleksibel.