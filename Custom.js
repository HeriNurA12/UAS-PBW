document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. LOGIKA VALIDASI UKURAN (> 0 cm) ---
    const sizeInputs = document.querySelectorAll('.size-input');

    // Mencegah input karakter non-angka dan - (minus) di level keyboard
    sizeInputs.forEach(input => {
        input.addEventListener('keydown', function(e) {
            if(e.key === '-' || e.key === 'e') {
                e.preventDefault();
            }
        });

        // Validasi saat mengetik/berubah
        input.addEventListener('input', function() {
            validateSize(this);
        });
    });

    function validateSize(inputElement) {
        const value = parseFloat(inputElement.value);
        
        // Cek jika kosong atau <= 0
        if (inputElement.value === "" || value <= 0) {
            inputElement.classList.add('error');
            return false;
        } else {
            inputElement.classList.remove('error');
            return true;
        }
    }


    // --- 2. LOGIKA PILIH WARNA (COLOR PICKER) ---
    const realColorInput = document.getElementById('realColorInput');
    const visualColorCircle = document.getElementById('visualColorCircle');
    const colorHexText = document.getElementById('colorHexText');

    // Saat user memilih warna dari palet
    realColorInput.addEventListener('input', function() {
        const selectedColor = this.value;
        
        // Ubah warna lingkaran visual
        visualColorCircle.style.backgroundColor = selectedColor;
        
        // Ubah teks kode warna (opsional, agar user tahu)
        colorHexText.innerText = selectedColor;
    });


    // --- 3. LOGIKA UPLOAD FILE ---
    const dropArea = document.getElementById('dropArea');
    const fileInput = document.getElementById('fileInput');
    const btnSelectFile = document.getElementById('btnSelectFile');
    const dropText = document.getElementById('dropText');

    btnSelectFile.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', function() {
        handleFile(this.files[0]);
    });

    // Drag & Drop Events
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropArea.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        dropArea.addEventListener(eventName, () => dropArea.classList.add('active'), false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropArea.addEventListener(eventName, () => dropArea.classList.remove('active'), false);
    });

    dropArea.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFile(files[0]);
    });

    function handleFile(file) {
        if (file) {
            dropText.innerHTML = `File Terpilih:<br><span class="file-name-display">${file.name}</span>`;
        }
    }


    // --- 4. LOGIKA SUBMIT FORM ---
    const form = document.getElementById('customOrderForm');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isFormValid = true;

        // A. Cek Ukuran > 0
        sizeInputs.forEach(input => {
            if (!validateSize(input)) {
                isFormValid = false;
            }
        });

        // B. Cek Bahan (Wajib Pilih 1)
        // querySelector hanya mengambil satu yang :checked karena tipe radio
        const selectedMaterial = document.querySelector('input[name="material"]:checked');
        
        if (!selectedMaterial) {
            alert("Mohon pilih jenis bahan kayu.");
            isFormValid = false;
        }

        if (isFormValid) {
            // Data siap dikirim
            const sizes = Array.from(sizeInputs).map(input => input.value + "cm");
            const materialValue = selectedMaterial.value;
            const colorValue = realColorInput.value;
            const fileName = fileInput.files[0] ? fileInput.files[0].name : "Tidak ada file";

            const summary = `
                Ringkasan Pesanan:
                ------------------
                Dimensi: ${sizes.join(' x ')}
                Bahan: ${materialValue}
                Warna Hex: ${colorValue}
                Lampiran: ${fileName}
            `;

            alert(summary);
            // form.submit(); // Aktifkan jika backend sudah siap
        } else {
            alert("Mohon periksa input Anda. Ukuran harus lebih dari 0 dan bahan harus dipilih.");
        }
    });

});