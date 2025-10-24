document.getElementById("formRegistrasi").addEventListener("submit", function(event) {
  event.preventDefault(); // mencegah reload halaman

  const namaDepan = document.getElementById("namaDepan").value;
  const namaBelakang = document.getElementById("namaBelakang").value;
  const namaLengkap = `${namaDepan} ${namaBelakang}`;

  console.log(`Nama Lengkap : ${namaLengkap}`);
  alert(`Nama Lengkap : ${namaLengkap}`);
});
