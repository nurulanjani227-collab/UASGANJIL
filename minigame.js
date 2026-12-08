//variabel untuk menyimpan potensi makan kucing 
//dengan nilai awal nol(0)
let porsi = 0

// siapkan aset suara di variabel
let suaraMakan = new Audio("gambar/makan.mp3")
let suaraMain = new Audio("gambar/main.mp3")
let suaraReset = new Audio("audio/reset.mp3")

function tabung() {
  // efek suara makan 
  suaraMakan.currentTime = 0
  suaraMakan.play()
  
  // 1. ambil teks dari input angka kotak teks
  let teksInput = document.getElementById('Input-makanan').value
  // 2. ubah string menjadi angka
  let jumblahMakanan = Number(teksInput)
  // 3. operasi penjumlahan angka
  porsi = porsi + jumblahMakanan
  
  
  updateTampilan()
}

//fungsi untuk memperbarui tampilan html
function updateTampilan() {
  //update angka porsi makan 
  document.getElementById('teks-porsi').innerText = porsi
  
  if (porsi >= 10) {
    //ganti gambar kucing menjadi kucing gemuk
    document.getElementById('foto-kucing').src = "gambar/.jpg"
    //menampilkan tuliasan kucing gemuk
    document.getElementById('setatus kucing').innerText = "kucing gemuk 🐱"
  } else if (porsi >= 20) {
    //ganti gambar kucing sedang
    document.getElementById('foto-kucing').src = "gambar/.jpg"
    //menampilkan rulisan kucing sedang
    document.getElementById('setatus kucing').innerText = "kucing sedeng"
  } else {
    //ganti gambar kucing sedang
    document.getElementById('foto-kucing').src = "gambar/k.jpg"
    //menampilkan rulisan kucing sedang
    document.getElementById('setatus kucing').innerText = "kucing kurus"
  }
  
}

function tarik() {
  // efek suara main 
  suaraMain.currentTime = 0
  suaraMain.play()
  
  // mengurangi porsi 1 jagn sampai negatif 
  if (porsi > 0) {
    porsi = porsi - 1
  }
  updateTampilan()
}

  // efek suara rese
  suaraReset.currentTime = 0
  porsi = 0
  
  updateTampilan()

//fungsi untuk memperbarui tampilan html