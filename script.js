// === 1. INISIALISASI DOM ELEMENTS ===
const form = document.querySelector('form');

// Mencari elemen slider berdasarkan ID
// Jika ID di HTML tidak ada, nilai akan menjadi NULL dan tidak berubah
const inputs = {
    materi: document.getElementById('input-materi'),
    kelas: document.getElementById('input-kelas'),
    siswa: document.getElementById('input-siswa'),
    teknologi: document.getElementById('input-teknologi')
};

const labels = {
    materi: document.getElementById('val-materi'),
    kelas: document.getElementById('val-kelas'),
    siswa: document.getElementById('val-siswa'),
    teknologi: document.getElementById('val-teknologi')
};

// === 2. FUNGSI UPDATE SLIDER REAL-TIME ===
Object.keys(inputs).forEach(key => {
    if(inputs[key]) {
        inputs[key].addEventListener('input', (e) => {
            labels[key].innerText = e.target.value;
        });
    }
});

// === 3. PROSES SUBMIT FORM ===
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('teacher-name').value;
    const subject = document.getElementById('subject').value;

    if(name.trim() === "") {
        alert("Mohon masukkan nama guru!");
        return;
    }

    const inputSection = form.closest('.glass-card');
    
    // Tampilkan Loading
    const loadingHTML = `
        <div class="ai-loader" id="temp-loader" style="text-align: center; padding: 2rem;">
            <div class="scan-ring"></div>
            <div class="ai-status" id="ai-status-text">Inisialisasi Model...</div>
            <p style="color: var(--text-gray);">AI sedang memproses data pedagogik...</p>
        </div>
    `;
    
    inputSection.innerHTML = loadingHTML;
    inputSection.classList.add('loading-active');

    simulateAIProcess(name, subject, inputSection);
});

// === 4. SIMULASI AI & HITUNG SKOR ===
function simulateAIProcess(name, subject, container) {
    const statusText = document.getElementById('ai-status-text');
    const messages = [
        "Menghubungkan ke Neural Network...",
        "Menganalisis Data Pedagogik...",
        "Mendeteksi Pola Interaksi Kelas...",
        "Menghitung Skor Kompetensi...",
        "Finalisasi Laporan..."
    ];

    let step = 0;
    const interval = setInterval(() => {
        if(step < messages.length && statusText) {
            statusText.innerText = messages[step];
            step++;
        }
    }, 800);

    setTimeout(() => {
        clearInterval(interval);
        calculateAndShowResults(name, subject, container);
    }, 4000);
}

// === 5. FUNGSI UTAMA MENAMPILKAN HASIL ===
function calculateAndShowResults(name, subject, container) {
    // Ambil nilai dari input slider
    // Jika input tidak ditemukan (ID salah), gunakan nilai default 0
    const vMateri = inputs.materi ? parseInt(inputs.materi.value) : 0;
    const vKelas = inputs.kelas ? parseInt(inputs.kelas.value) : 0;
    const vSiswa = inputs.siswa ? parseInt(inputs.siswa.value) : 0;
    const vTeknologi = inputs.teknologi ? parseInt(inputs.teknologi.value) : 0;

    // Hitung Rata-rata
    const average = Math.round((vMateri + vKelas + vSiswa + vTeknologi) / 4);

    const resultHTML = `
        <div style="text-align: center; margin-bottom: 2rem;">
            <h2 id="result-name">${name}</h2>
            <p id="result-subject" style="color: var(--accent);">${subject}</p>
        </div>

        <div class="score-container">
            <div class="score-circle" id="score-circle-graph">
                <div class="score-inner">
                    <span class="score-number" id="final-score">0</span>
                    <span class="score-label">Skor AI</span>
                </div>
            </div>
        </div>

        <div class="analysis-card">
            <div class="analysis-title">
                <span>Kompetensi Total</span>
                <span id="label-grade">A</span>
            </div>
            <p id="ai-summary" style="font-size: 0.9rem; color: var(--text-light); line-height: 1.5;">
                Analisis sedang dimuat...
            </p>
        </div>

        <!-- Progress Bar -->
        <div class="range-container">
            <div class="range-header">
                <label>Penguasaan Materi</label>
                <span id="res-materi">0%</span>
            </div>
            <div class="progress-bar"><div class="progress-fill" id="fill-materi"></div></div>
        </div>

        <div class="range-container">
            <div class="range-header">
                <label>Manajemen Kelas</label>
                <span id="res-kelas">0%</span>
            </div>
            <div class="progress-bar"><div class="progress-fill" id="fill-kelas"></div></div>
        </div>

        <div class="range-container">
            <div class="range-header">
                <label>Keterlibatan Siswa</label>
                <span id="res-siswa">0%</span>
            </div>
            <div class="progress-bar"><div class="progress-fill" id="fill-siswa"></div></div>
        </div>

        <div class="range-container" style="margin-bottom: 2rem;">
            <div class="range-header">
                <label>Inovasi & Teknologi</label>
                <span id="res-teknologi">0%</span>
            </div>
            <div class="progress-bar"><div class="progress-fill" id="fill-teknologi"></div></div>
        </div>

        <button class="btn btn-outline" onclick="location.reload()">
            <i class="fa-solid fa-rotate-left"></i> Evaluasi Ulang
        </button>
    `;

    container.innerHTML = resultHTML;

    setTimeout(() => {
        animateScore(average);
        updateBars(vMateri, vKelas, vSiswa, vTeknologi);
        generateFeedback(average);
    }, 100);
}

// === 6. ANIMASI ANGKA ===
function animateScore(targetScore) {
    const scoreEl = document.getElementById('final-score');
    const circleEl = document.getElementById('score-circle-graph');
    
    let current = 0;
    const duration = 1500;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = targetScore / steps;

    const timer = setInterval(() => {
        current += increment;
        if (current >= targetScore) {
            current = targetScore;
            clearInterval(timer);
        }
        scoreEl.innerText = Math.floor(current);
    }, stepTime);

    setTimeout(() => {
        const degree = (targetScore / 100) * 360;
        if(circleEl) {
            circleEl.style.background = `conic-gradient(var(--primary) ${degree}deg, #1e293b ${degree}deg)`;
        }
    }, 100);
}

// === 7. UPDATE PROGRESS BAR (DIPERBAIKI) ===
function updateBars(m, k, s, t) {
    // Mencari elemen berdasarkan ID yang benar: fill-materi, fill-kelas, dll
    const setBar = (suffix, val) => {
        const el = document.getElementById(`fill-${suffix}`);
        const txt = document.getElementById(`res-${suffix}`);
        if(el && txt) {
            txt.innerText = val + '%';
            el.style.width = val + '%';
        } else {
            console.error(`Elemen bar ${suffix} tidak ditemukan.`);
        }
    };
    
    setBar('materi', m);
    setBar('kelas', k);
    setBar('siswa', s);
    setBar('teknologi', t);
}

// === 8. GENERATE FEEDBACK ===
function generateFeedback(score) {
    const summaryEl = document.getElementById('ai-summary');
    const gradeEl = document.getElementById('label-grade');
    
    let grade, feedback;
    if(score >= 90) {
        grade = "A+ (Luar Biasa)";
        feedback = "Kinerja guru berada pada tingkat 'Expert'. Demonstrasi penguasaan materi yang luar biasa dan pemanfaatan teknologi yang optimal.";
    } else if(score >= 80) {
        grade = "A (Sangat Baik)";
        feedback = "Kinerja sangat kuat dengan indikator manajemen kelas yang solid. Tingkatkan variasi metode mengajar.";
    } else if(score >= 70) {
        grade = "B (Baik)";
        feedback = "Kinerja guru memuaskan namun masih ada ruang untuk peningkatan, terutama dalam integrasi teknologi di dalam kelas.";
    } else {
        grade = "C (Perlu Perhatian)";
        feedback = "Sistem AI mendeteksi kesulitan dalam manajemen kelas dan penguasaan materi. Disarankan untuk program mentoring.";
    }

    if(gradeEl) gradeEl.innerText = grade;
    if(summaryEl) summaryEl.innerText = feedback;
}
