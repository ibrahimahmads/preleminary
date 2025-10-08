const inventarisGudangAwal = [
  { id: "B001", nama: "Buku Tulis", stok: 150, harga: 5000 },
  { id: "P002", nama: "Pulpen Gel", stok: 200, harga: 3000 },
  { id: "B003", nama: "Buku Gambar", stok: 80, harga: 8000 },
  { id: "P004", nama: "Pensil Warna", stok: 120, harga: 12000 }
];

const manajemenInventaris = {
    data : inventarisGudangAwal,
    tambahBarang(id_barang, nama_barang, stock, harga_barang, arrData){
        arrData.push({id: id_barang, nama: nama_barang, stok: stock, harga: harga_barang})
        console.log(arrData)
    },
    updateStock(id,stock,arrData){
        const barang = arrData.find((barangs)=> barangs.id === id)
        if(barang === undefined)
        {
            console.log("Id barang tidak ditemukan")
        }else{
            console.log(barang)
        }
        
    },
    cariBarang(id,arrData){
        const barang = arrData.find((barangs)=> barangs.id === id)
        if(barang === undefined)
        {
            console.log("Id barang tidak ditemukan")
        }else{
            console.log(barang)
        }
        
    },
    totalNilaiInventaris(arrData){
        let total = 0;
        for(data of arrData)
        {
            total = total + this.data.harga
        }
        return total;
    },
}

// console.log(manajemenInventaris.data)
// manajemenInventaris.tambahBarang("P005","Pulpen Ajaib",50,2500,manajemenInventaris.data);
manajemenInventaris.cariBarang("P004",manajemenInventaris.data)