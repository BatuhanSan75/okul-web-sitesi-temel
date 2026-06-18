let students = JSON.parse(localStorage.getItem("students")) || [];
let chart;

// 🔐 login
function login() {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("panel").style.display = "block";
    updateUI();
}

// çıkış
function logout() {
    location.reload();
}

// dark mode
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

// ➕ EKLEME (SORUN BURASIYDI)
function addStudent() {

    let name = document.getElementById("name").value;
    let cls = document.getElementById("class").value;

    if (!name || !cls) return;

    students.push({ name, class: cls });

    localStorage.setItem("students", JSON.stringify(students));

    updateUI();
}

// ❌ SİL
function deleteStudent(i) {
    students.splice(i, 1);
    localStorage.setItem("students", JSON.stringify(students));
    updateUI();
}

// 📊 UI
function updateUI() {

    // 🔥 SAYI HATASI BURADA DÜZELTİLDİ
    document.getElementById("total").innerText = students.length;

    let list = document.getElementById("list");
    list.innerHTML = "";

    students.forEach((s, i) => {
        list.innerHTML += `
            <li>
                ${s.name} - ${s.class}
                <button onclick="deleteStudent(${i})">Sil</button>
            </li>
        `;
    });

    drawChart();
}

// 📊 GRAFİK
function drawChart() {

    let data = {};

    students.forEach(s => {
        data[s.class] = (data[s.class] || 0) + 1;
    });

    if (chart) chart.destroy();

    chart = new Chart(document.getElementById("chart"), {
        type: "bar",
        data: {
            labels: Object.keys(data),
            datasets: [{
                label: "Öğrenci",
                data: Object.values(data)
            }]
        }
    });
}