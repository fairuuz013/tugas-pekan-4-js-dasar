// soal 6
// let btn1 = document.getElementById("btn");
// let msg = document.getElementById("msg");

// btn1.onclick = function () {
//   msg.innerHTML = "tombol sudah di klik ";
// };

// // soal 7
// let area = document.getElementById("area");
// area.onmouseover = function () {
//   area.style.backgroundColor = "yellow";
// };

// area.onmouseout = function () {
//   area.style.backgroundColor = "lighygray";
// };

// // soal 8
// let inp = document.getElementById("inp");
// let show = document.getElementById("show");

// inp.oninput = function () {
//   show.innerText = this.value;
// };

// // soal 9
// let btn3 = document.getElementById("once");

// btn3.onclick = function () {
//   btn3.disable = true;
//   btn3.innerHTML = "udah di klik yahh";
// };

// //  soal 10
// let btn2 = document.getElementById("double");
// let info = document.getElementById("info");

// btn2.onclick = function () {
//   info.innerHTML = "Jalan yuuuu (: ";
// };

// info.onclick = function () {
//   info.innerHTML = "boleh ";
// };

// soal 11
let btn4 = document.getElementById("btn");
function ubahWarna() {
  btn4.style.backgroundColor = "yello";
}

function logConsole() {
  console.log("Tombol diklik");
}
btn4.addEventListener("click", ubahWarna);
btn4.addEventListener("click", logConsole);

//soal 12
let btn5 = document.getElementById("btn");
let remove = document.getElementById("remove");

function ubahWarna() {
  btn5.style.backgroundColor = "blue";
}
btn5.addEventListener("click", ubahWarna);
remove.addEventListener("click", function () {
  btn5.removeEventListener("click", ubahWarna);
  alert("udah warna di di hapus ");
});

// soal 13
let form = document.getElementById("myForm");
let type = document.getElementById("nama");
form.addEventListener("submit", function (e) {
  e.preventDefault(); // biar ga reload
  console.log("Nama yang diketik:", nama.value);
});

// soal 14
const list = document.getElementById("list");

list.addEventListener("click", function (e) {
  if (e.target.tagName === "LI") {
    e.target.innerText = "Kamu klik: " + e.target.innerText;
  }
});


//soal 15 
let btn6 = document.getElementById("sekali1")
btn6.addEventListener("click", function(){
    alert("Tombol ini cuman jalan sekali")
}, {once: true})