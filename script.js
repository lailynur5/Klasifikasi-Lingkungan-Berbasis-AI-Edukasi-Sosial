// VARIABEL ELEMENT
const loginPage = document.getElementById('login-page');
const mainApp = document.getElementById('main-app');
const loginForm = document.getElementById('login-form');
const fileInput = document.getElementById('file-input');
const dropArea = document.getElementById('drop-area');
const imagePreview = document.getElementById('image-preview');
const previewContainer = document.getElementById('preview-container');

// --- 1. SISTEM LOGIN SIMULASI ---
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    // Password sederhana: admin / 12345
    if (user === "admin" && pass === "12345") {
        loginPage.classList.add('hidden');
        mainApp.classList.remove('hidden');
    } else {
        document.getElementById('login-error').classList.remove('hidden');
    }
});

function logout() {
    location.reload(); // Refresh halaman untuk kembali ke login
}

// --- 2. SISTEM UNGGAH GAMBAR ---
dropArea.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', function() {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            imagePreview.src = e.target.result;
            previewContainer.classList.remove('hidden');
            dropArea.classList.add('hidden');
        }
        reader.readAsDataURL(file);
    }
});

// --- 3. SISTEM AI SIMULASI ---
function analyzeImage() {
    // Tampilkan Loading
    document.getElementById('empty-state').classList.add('hidden');
    document.getElementById('ai-loading').classList.remove('hidden');
    document.getElementById('ai-result-box').classList.add('hidden');
    document.getElementById('btn-analyze').disabled = true;

    // Simulasi AI sedang memproses (3 detik)
    setTimeout(() => {
        document.getElementById('ai-loading').classList.add('hidden');
        document.getElementById('ai-result-box').classList.remove('hidden');
        document.getElementById('btn-analyze').disabled = false;

        // Data Simulasi Hasil AI
        const results = [
            { icon: "♻️", title: "Sampah Organik", desc: "Produk ini tergolong organik. Bisa diolah menjadi pupuk kompos untuk membantu pertumbuhan tanaman." },
            { icon: "🥤", title: "Sampah Plastik", desc: "Produk ini berbahan anorganik (plastik). Harap masukkan ke tempat sampah khusus daur ulang." },
            { icon: "⚠️", title: "Limbah Berbahaya (B3)", desc: "Hati-hati! Ini mengandung zat berbahaya. Jangan dibuang sembarangan, hubungi pengelola limbah." }
        ];

        // Pilih hasil secara acak untuk simulasi
        const randomResult = results[Math.floor(Math.random() * results.length)];

        // Tampilkan Hasil
        document.getElementById('result-icon').innerText = randomResult.icon;
        document.getElementById('result-title').innerText = randomResult.title;
        document.getElementById('result-desc').innerText = randomResult.desc;

    }, 3000);
}
