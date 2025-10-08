// function hitungTotalPesanan(jumlahKopi = 0,jenisKopi = "",jumlahPastry = 0)
// {
//     let kopi = jenisKopi.toLowerCase();
//     let hargaKopi = 18000;
//     let totalHarga = 0;

//     if((jumlahKopi < 0 && jumlahPastry < 0))
//     {
//         console.log("Jumlah kopi dan jumlah pastry tidak boleh bernilai negatif")
//         return;
//     }

//     if(jumlahKopi > 3 && kopi !== "espresso")
//     {
//         diskon = (hargaKopi * jumlahKopi * 10)/100
//         totalHarga = (hargaKopi * jumlahKopi) - diskon
//     }else if(kopi === "espresso")
//     {
//         hargaKopi = 20000;
//         if(jumlahKopi > 3)
//         {
//             diskon = (hargaKopi * jumlahKopi * 10)/100
//             totalHarga = (hargaKopi * jumlahKopi) - diskon
//         }else{
//             totalHarga = hargaKopi * jumlahKopi;
//         }
//     }else{
//         totalHarga = jumlahKopi * hargaKopi
//     }

//     if(jumlahPastry !== 0)
//     {
//         hargaPastry = 15000;
//         totalHarga = totalHarga + (hargaPastry * jumlahPastry)
//     }

//     return totalHarga;
// }

// console.log(`Total harga yang harus dibayar : Rp.${hitungTotalPesanan(2,'capucino',0)}`)
// console.log(`Total harga yang harus dibayar : Rp.${hitungTotalPesanan(2,'espresso',0)}`)
// console.log(`Total harga yang harus dibayar : Rp.${hitungTotalPesanan(4,'Espresso',0)}`)
// console.log(`Total harga yang harus dibayar : Rp.${hitungTotalPesanan(4,'capucino',2)}`)
// console.log(`Total harga yang harus dibayar : Rp.${hitungTotalPesanan(3,'capucino',1)}`)

let sekolah = {
    nama: "SMA 1 Jakarta",
    alamat: {
        jalan: "Jl. Sudirman No. 1",
        kota: "Jakarta",
        kodePos: "12345"
    },
    kepalaSekolah: {
        nama: "Pak Ahmad",
        nip: "123456789"
    }
};

console.log(sekolah.kepalaSekolah.nama)
console.log(sekolah["kepalaSekolah"]["nama"])
sekolah["kepalaSekolah"]["nama"] = "Ibrahim Ahmad"
sekolah["kepalaSekolah"]["noHp"] = "081737636634889"

console.log(sekolah["kepalaSekolah"]["nama"])
console.log(sekolah["kepalaSekolah"]["noHp"])

sekolah.kepalaSekolah.noHp = "0812345678"
sekolah.kepalaSekolah.umur = 45

console.log(sekolah["kepalaSekolah"]["noHp"])
console.log(sekolah["kepalaSekolah"]["umur"])