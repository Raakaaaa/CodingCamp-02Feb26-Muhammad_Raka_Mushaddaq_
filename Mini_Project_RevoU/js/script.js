// 1. Ambil elemen dari HTML
const taskInput = document.getElementById('taskInput');
const dateInput = document.getElementById('dateInput');
const taskList = document.getElementById('taskList');

// 2. Fungsi untuk nambah tugas
function addTask() {
    const taskValue = taskInput.value;
    const dateValue = dateInput.value;
    const emptyMessage = document.getElementById('emptyMessage');

    if (taskValue === "") {
        alert("Isi tugasnya dulu dong!");
        return;
    }
    
    if (emptyMessage) {
        emptyMessage.remove();          
    }

    // Hapus tulisan "No Task Found" kalau ini tugas pertama
    if (taskList.innerHTML.includes("No Task Found")) {
        taskList.innerHTML = "";
    }

    // 3. Buat element HTML baru untuk baris tugas
    const taskRow = document.createElement('div');
    taskRow.className = "grid grid-cols-4 p-4 text-center border-b border-purple-800 items-center text-white";
    
    taskRow.innerHTML = `
        <div class="text-left pl-4">${taskValue}</div>
        <div>${dateValue || '-'}</div>
        <div>
            <span onclick="toggleStatus(this)" class="status-btn cursor-pointer bg-yellow-500 text-[10px] px-2 py-1 rounded text-white">
            Pending
            </span>
        </div>
        <div>
            <button onclick="this.parentElement.parentElement.remove()" class="text-red-400 hover:text-red-600">Delete</button>
        </div>
    `;

    // 4. Masukkan ke dalam list
    taskList.appendChild(taskRow);

    // 5. Kosongkan input lagi
    taskInput.value = "";
    dateInput.value = "";
}

function deleteAll() {
    if (confirm("Hapus semua tugas?")) {
        const taskList = document.getElementById('taskList');
        taskList.innerHTML = `
            <div id="emptyMessage" class="bg-purple-300 p-8 text-center text-purple-900 font-medium">
                No Task Found
            </div>
        `;
    }
}

// Fungsi buat ganti status kalau tulisan Pending diklik
function toggleStatus(element) {
    if (element.innerText === "Pending") {
        element.innerText = "Done";
        element.classList.remove("bg-yellow-500");
        element.classList.add("bg-green-500");
    } else {
        element.innerText = "Pending";
        element.classList.remove("bg-green-500");
        element.classList.add("bg-yellow-500");
    }
}

// Fungsi Filter
let filterMode = "all"; 
function filterTasks() {
    const rows = document.querySelectorAll("#taskList > div:not(#emptyMessage)");
    
    // Ganti-ganti mode filter setiap tombol dipencet
    if (filterMode === "all") filterMode = "pending";
    else if (filterMode === "pending") filterMode = "done";
    else filterMode = "all";

    // Update tulisan di tombol filter biar ketahuan lagi mode apa
    document.querySelector("button[onclick='filterTasks()']").innerText = `Filter: ${filterMode.toUpperCase()}`;

    rows.forEach(row => {
        const status = row.querySelector(".status-btn").innerText.toLowerCase();
        if (filterMode === "all") {
            row.style.display = "grid";
        } else if (status === filterMode) {
            row.style.display = "grid";
        } else {
            row.style.display = "none";
        }
    });
}