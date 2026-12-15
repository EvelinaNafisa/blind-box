const popup = document.getElementById("popup");
const popupFoto = document.getElementById("popupFoto");
const popupBrand = document.getElementById("popupBrand");
const popupNama = document.getElementById("popupNama");
const popupDeskripsi = document.getElementById("popupDeskripsi");
const popupHarga = document.getElementById("popupHarga");
const tombolTutup = document.getElementById("tombolTutup");

const semuaKartu = document.querySelectorAll(".card");
const semuaFoto = document.querySelectorAll("img");

for (const kartu of semuaKartu) {
  kartu.addEventListener("click", function () {
    popupFoto.src = kartu.querySelector("img").src;
    popupBrand.textContent = kartu.dataset.brand;
    popupNama.textContent = kartu.dataset.nama;
    popupDeskripsi.textContent = kartu.dataset.deskripsi;
    popupHarga.textContent = kartu.dataset.harga;

    popup.classList.add("tampil");
  });
}

function tutupPopup() {
  popup.classList.remove("tampil");
}

tombolTutup.addEventListener("click", tutupPopup);
popup.addEventListener("click", function (e) {
  if (e.target === popup) {
    tutupPopup();
  }
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    tutupPopup();
  }
});

for (const foto of semuaFoto) {
  foto.onerror = function () {
    foto.onerror = null;                    
    foto.src = "images/placeholder.svg";
  };
}