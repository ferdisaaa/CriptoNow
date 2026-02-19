// 1. Ambil elemen HTML
const btcPriceElement = document.getElementById('btc-price');
const ethPriceElement = document.getElementById('eth-price');
const xautPriceElement = document.getElementById('xaut-price');
const refreshButton = document.getElementById('btn-refresh');
const statusMessage = document.getElementById('status-message');

// API Endpoint (URL Data)
const API_URL = 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,tether-gold&vs_currencies=idr';

// 2. Fungsi Utama (Async/Await)
async function updatePrices() {
    
    // JEJAK 1: Fungsi mulai dipanggil
    console.log("▶️ [STEP 1] Fungsi updatePrices dimulai...");

    // --- STATE 1: LOADING (Pending) ---
    refreshButton.innerText = "Mengambil Data...";
    refreshButton.disabled = true; 
    statusMessage.innerText = "Sedang menghubungi server...";
    statusMessage.style.color = "#94a3b8"; 

    try {
        // JEJAK 2: Sebelum melakukan fetch
        console.log(" [STEP 2] Mengirim permintaan ke CoinGecko...");

        // --- PROSES FETCH ---
        const response = await fetch(API_URL);

        // JEJAK 3: Setelah fetch selesai (mendapat respon HTTP)
        console.log(" [STEP 3] Respon diterima! Status Code:", response.status);

        if (!response.ok) {
            throw new Error('Gagal terhubung ke server CoinGecko');
        }

        const data = await response.json();

        // JEJAK 4: Setelah data mentah diubah jadi JSON
        console.log(" [STEP 4] Data JSON berhasil dibaca:", data);

        // --- STATE 2: SUKSES (Fulfilled) ---
        const formatRupiah = new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0 
        });

        // Update Text di HTML
        btcPriceElement.innerText = formatRupiah.format(data.bitcoin.idr);
        ethPriceElement.innerText = formatRupiah.format(data.ethereum.idr);
        xautPriceElement.innerText = formatRupiah.format(data['tether-gold'].idr);

        // Update Status
        statusMessage.innerText = `Terakhir update: ${new Date().toLocaleTimeString()}`;
        statusMessage.style.color = "#4ade80"; 
        
        console.log("[STEP 5] UI berhasil di-update dengan harga baru.");

    } catch (error) {
        // --- STATE 3: GAGAL (Rejected) ---
        console.error(" [ERROR] Terjadi masalah:", error);
        
        statusMessage.innerText = "Gagal mengambil data. Cek koneksi internetmu.";
        statusMessage.style.color = "#fca5a5"; 
        
        btcPriceElement.innerText = "Error";
        ethPriceElement.innerText = "Error";
        xautPriceElement.innerText = "Error";

    } finally {
        // --- FINAL (Selesai) ---
        console.log("[FINALLY] Proses selesai. Mengaktifkan tombol kembali.\n-----------------------------");
        
        refreshButton.innerText = "Update Harga";
        refreshButton.disabled = false;
    }
}

// 3. Event Listener
refreshButton.addEventListener('click', updatePrices);

// Jalankan otomatis saat web pertama dibuka
updatePrices();