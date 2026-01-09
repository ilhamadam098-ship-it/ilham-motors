// Database Komponen Sistem Kemudi Terintegrasi
const dbKomponen = [
    // --- KOMPONEN UTAMA ---
    { 
        nama: "Roda Kemudi (Steering Wheel)", 
        info: "Komponen input utama yang menerima tenaga putar langsung dari pengemudi untuk mengarahkan roda depan.", 
        gambar: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Steering_wheel_of_a_car.jpg/640px-Steering_wheel_of_a_car.jpg",
        sumber: "https://www.toyota.astra.co.id/corporate-information/news-promo/read/kemudi-mobil-fungsi-dan-tips-merawat-sistem-kemudi-agar-tetap-optimal",
        tipe: "Website Resmi"
    },
    { 
        nama: "Steering Column (Kolom Kemudi)", 
        info: "Batang baja yang meneruskan putaran roda kemudi ke steering gear, biasanya dilengkapi mekanisme penyerap benturan.", 
        gambar: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Steering_column.jpg/640px-Steering_column.jpg",
        sumber: "https://youtu.be/ZALyzDzccrs",
        tipe: "Video YouTube"
    },
    { 
        nama: "Universal Joint (U-joint)", 
        info: "Sambungan fleksibel pada steering shaft yang memungkinkan transmisi tenaga putar pada sudut yang berbeda.", 
        gambar: "https://cdn.pixabay.com/photo/2014/05/18/19/15/universal-joint-347513_1280.jpg",
        sumber: "https://youtu.be/ZALyzDzccrs",
        tipe: "Video YouTube"
    },
    { 
        nama: "Steering Shaft", 
        info: "Batang penghubung di dalam kolom kemudi yang mentransmisikan torsi dari roda kemudi menuju roda gigi kemudi.", 
        gambar: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Poros_kemudi.jpg/640px-Poros_kemudi.jpg",
        sumber: "", 
        tipe: "Penjelasan Teknis"
    },
    { 
        nama: "Steering Gear / Gear Box", 
        info: "Mengubah gerakan putar dari roda kemudi menjadi gerakan linear dan meningkatkan momen putar agar kemudi terasa ringan.", 
        gambar: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Steering-gearbox.jpg/640px-Steering-gearbox.jpg",
        sumber: "https://youtu.be/ZALyzDzccrs",
        tipe: "Video YouTube"
    },
    { 
        nama: "Rack and Pinion", 
        info: "Sistem gigi kemudi yang paling umum digunakan pada mobil penumpang modern untuk mengubah rotasi menjadi gerak lurus.", 
        gambar: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Rack_and_pinion_steering.png/640px-Rack_and_pinion_steering.png",
        sumber: "https://youtu.be/XNjq_kvYna0",
        tipe: "Video YouTube"
    },
    { 
        nama: "Worm Gear", 
        info: "Komponen berbentuk ulir baut pada tipe recirculating ball yang menggerakkan sektor gear saat setir diputar.", 
        gambar: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Worm_gear.jpg/640px-Worm_gear.jpg",
        sumber: "", 
        tipe: "Penjelasan Teknis"
    },
    { 
        nama: "Pitman Arm & Idler Arm", 
        info: "Meneruskan gerakan dari steering gear ke link kemudi dan menjaga keselarasan gerakan linkage kemudi.", 
        gambar: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Pitman_arm.jpg/640px-Pitman_arm.jpg",
        sumber: "", 
        tipe: "Penjelasan Teknis"
    },
    { 
        nama: "Center Link / Drag Link", 
        info: "Batang penghubung utama yang menyatukan seluruh rangkaian linkage kemudi dari sisi kanan ke kiri.", 
        gambar: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Drag_link.jpg/640px-Drag_link.jpg",
        sumber: "", 
        tipe: "Penjelasan Teknis"
    },
    { 
        nama: "Tie Rod End (Inner & Outer)", 
        info: "Menghubungkan steering gear dengan knuckle roda untuk mendorong atau menarik roda saat membelok.", 
        gambar: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Tie_rod_end.jpg/640px-Tie_rod_end.jpg",
        sumber: "https://youtu.be/ZALyzDzccrs",
        tipe: "Video YouTube"
    },
    { 
        nama: "Steering Knuckle", 
        info: "Titik tumpu roda depan yang memungkinkan roda berputar secara horizontal saat sistem kemudi bekerja.", 
        gambar: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Steering_knuckle.jpg/640px-Steering_knuckle.jpg",
        sumber: "https://youtu.be/ZALyzDzccrs",
        tipe: "Video YouTube"
    },
    { 
        nama: "Ball Joint (Atas & Bawah)", 
        info: "Sambungan engsel berbentuk bola yang memungkinkan knuckle bergerak ke berbagai arah sesuai input kemudi dan suspensi.", 
        gambar: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Ball_joint.jpg/640px-Ball_joint.jpg",
        sumber: "https://youtu.be/XNjq_kvYna0",
        tipe: "Video YouTube"
    },

    // --- KOMPONEN POWER STEERING ---
    { 
        nama: "Power Steering Pump", 
        info: "Pompa yang menghasilkan tekanan fluida untuk meringankan beban pengemudi saat membelokkan roda.", 
        gambar: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Power_steering_pump.jpg/640px-Power_steering_pump.jpg",
        sumber: "https://youtu.be/XNjq_kvYna0",
        tipe: "Video YouTube"
    },
    { 
        nama: "Reservoir Oli Power Steering", 
        info: "Wadah penampungan fluida power steering untuk menjaga suplai oli ke sistem pompa.", 
        gambar: "https://m.media-amazon.com/images/I/61M6D7C8o1L._AC_SL1500_.jpg",
        sumber: "https://youtu.be/XNjq_kvYna0",
        tipe: "Video YouTube"
    },
    { 
        nama: "Motor Listrik Power Steering (EPS)", 
        info: "Memberikan bantuan tenaga putar langsung secara elektronik untuk meringankan kemudi pada mobil modern.", 
        gambar: "https://upload.wikimedia.org/wikipedia/commons/3/36/Electric_Power_Steering_Motor.jpg",
        sumber: "https://youtu.be/Z1gLIfl3bHQ",
        tipe: "Video YouTube"
    },
    { 
        nama: "ECU / Control Unit Steering", 
        info: "Komputer pengendali yang mengatur arus ke motor EPS berdasarkan input dari berbagai sensor kemudi.", 
        gambar: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Electronic_Control_Unit.jpg/640px-Electronic_Control_Unit.jpg",
        sumber: "https://youtu.be/Z1gLIfl3bHQ",
        tipe: "Video YouTube"
    },

    // --- KOMPONEN PENDUKUNG ---
    { 
        nama: "Steering Rack Boot", 
        info: "Karet pelindung yang menjaga kebersihan as rack dari debu, kotoran, dan air.", 
        gambar: "https://m.media-amazon.com/images/I/61Gq-vR2O2L._AC_SL1200_.jpg",
        sumber: "https://youtu.be/XNjq_kvYna0",
        tipe: "Video YouTube"
    },
    { 
        nama: "Bushing Steering", 
        info: "Karet peredam getaran yang dipasang pada sambungan kemudi untuk meningkatkan kenyamanan berkendara.", 
        gambar: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Bushing.jpg/640px-Bushing.jpg",
        sumber: "", 
        tipe: "Penjelasan Teknis"
    },
    { 
        nama: "Wheel Hub & Bearing Roda", 
        info: "Dudukan tempat roda terpasang yang memungkinkan roda berputar dengan gesekan yang sangat rendah.", 
        gambar: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Wheel_bearing_hub.jpg/640px-Wheel_bearing_hub.jpg",
        sumber: "https://youtu.be/ZALyzDzccrs",
        tipe: "Video YouTube"
    }
];

// Logika Fungsi Pencarian (Tetap menggunakan kodingan final Anda)
document.getElementById('searchInput').addEventListener('input', function(e) {
    const keyword = e.target.value.toLowerCase();
    const displayArea = document.getElementById('resultArea');
    const match = dbKomponen.find(item => item.nama.toLowerCase().includes(keyword));

    if (keyword === "") {
        displayArea.innerHTML = '<div class="empty-state"><p>Silahkan ketik nama komponen...</p></div>';
    } else if (match) {
        displayArea.innerHTML = `
            <div class="res-card">
                <img src="${match.gambar}" alt="${match.nama}" class="res-img" onerror="this.src='https://via.placeholder.com/300?text=Gambar+Tersedia'">
                <div class="res-info">
                    <span class="badge-source">${match.tipe}</span>
                    <h3>${match.nama}</h3>
                    <p>${match.info}</p>
                    ${match.sumber ? `<a href="${match.sumber}" target="_blank" class="btn-visit">Lihat Sumber</a>` : ''}
                </div>
            </div>`;
    } else {
        displayArea.innerHTML = '<p style="text-align:center;">Komponen tidak ditemukan.</p>';
    }
});
function switchTab(evt, tabId) {
    // 1. Sembunyikan semua panel
    const panels = document.querySelectorAll('.tab-panel');
    panels.forEach(p => p.classList.remove('active'));
    
    // 2. Nonaktifkan semua tombol
    const triggers = document.querySelectorAll('.tab-trigger');
    triggers.forEach(t => t.classList.remove('active'));
    
    // 3. Tampilkan panel yang diklik
    document.getElementById(tabId).classList.add('active');
    evt.currentTarget.classList.add('active');
}