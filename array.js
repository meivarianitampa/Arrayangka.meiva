
// 1. Membuat array berisi angka acak
let angka = [15, 8, 23, 10, 7, 12, 5, 20];

console.log("Array awal:", angka);

// 2. Mengurutkan dari terbesar ke terkecil
let terbesar = [...angka].sort((a, b) => b - a);
console.log("Urutan terbesar ke terkecil:", terbesar);

// 3. Mengurutkan dari terkecil ke terbesar
let terkecil = [...angka].sort((a, b) => a - b);
console.log("Urutan terkecil ke terbesar:", terkecil);

// 4. Menjumlahkan semua nilai dalam array
let jumlah = angka.reduce((total, nilai) => total + nilai, 0);
console.log("Jumlah semua angka:", jumlah);

// 5. Menampilkan angka ganjil dan genap
let ganjil = angka.filter(nilai => nilai % 2 !== 0);
let genap = angka.filter(nilai => nilai % 2 === 0);

console.log("Angka ganjil:", ganjil);
console.log("Angka genap:", genap);
