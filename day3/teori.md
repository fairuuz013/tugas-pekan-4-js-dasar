## 1 Apa fungsi
 LocalStorege dalam javaScipt adalah untuk menyimpan data dalam pasangan key-value pada browser penggunaan secara local, tanpa tanggal kadaluarsa yang tetep ada bahkan setelah browser di tutup dan dibuka kembali.

## 2 Apa berbedaan localStorege & sessionStorege 
-LocalStorege data nya tetap ada walau browser di tutup 
-sessionStorege data ilang otomatis pas tab atau browser ditutup

## 3 Cara nyimpen data string ke localStorage
-inti nya kalo kasih nama key dan isi data value biar browser tau simpen apa 

## 4 cara ngambil data dari localStorege 
-pake .getItem(key), panggil key yang udah disimpen, terus browser kasih balik datanya 

## 5 Cara hapus data tertentu di localStorage
-Pake .removeItem(key), jadi cuma data dengan key itu doang yang ilang, bukan semuanya.