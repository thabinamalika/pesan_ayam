function formatRupiah(angka) {
 return new Intl.NumberFormat('id-ID', { style: 'decimal' }).format(angka);
 }
 function hitungPembayaran() {
 // Harga
 const hargapensil= 5000;
 const hargapenghapus= 8000;
 const hargapulpen= 2000;
 const hargatipex= 5000 ; 
 const hargalabel= 7000;

 // Mengambil jumlah dari input
 const jumlahpensil= parseInt(document.getElementById('pensil').value) || 0;
 const jumlahpenghapus= parseInt(document.getElementById('penghapus').value) || 0;
 const jumlahpulpen= parseInt(document.getElementById('pulpen').value) || 0;
 const jumlahtipex= parseInt(document.getElementById('tipex').value) || 0;
 const jumlahlabel= parseInt(document.getElementById('label').value) || 0;
 
 // Menghitung total pembayaran
 const total = Math.round((jumlahpensil * hargapensil) +
                          (jumlahpenghapus * hargapenghapus) +
                          (jumlahpulpen * hargapulpen) +
                          (jumlahtipex* hargatipex) +
                          (jumlahlabel * hargalabel));

 document.getElementById('totalPembayaran').innerText = formatRupiah(total);
 }
