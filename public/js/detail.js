// =======================
// script.js
// =======================

// Ambil data project dari localStorage
let projects = JSON.parse(localStorage.getItem("projects")) || [];

// Fungsi untuk menampilkan detail project berdasarkan id di URL
function renderProjectDetail() {
  // Ambil id dari parameter URL, misalnya ?id=proj123456
  const urlParams = new URLSearchParams(window.location.search);
  const projectId = urlParams.get("id");

  if (!projectId) {
    document.getElementById("project-title").innerText = "Project not found!";
    return;
  }

  // Cari project yang sesuai dengan id
  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    document.getElementById("project-title").innerText = "Project not found!";
    return;
  }

  // Hitung durasi project (dalam hari)
  const start = new Date(project.startDate);
  const end = new Date(project.endDate);
  const durationDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

  // Tampilkan data di elemen HTML
  document.getElementById("project-title").innerText = project.name;
  document.getElementById("project-image").src = project.image;
  document.getElementById("project-date").innerText =
    `${start.toLocaleDateString()} - ${end.toLocaleDateString()}`;
  document.getElementById("project-duration").innerText = `${durationDays} days`;
  document.getElementById("project-detail").innerText = project.description;

  // Render teknologi (dalam bentuk badge)
  const techContainer = document.getElementById("project-tech");
  techContainer.innerHTML = project.technologies
    .map(
      (tech) =>
        `<span class="badge bg-primary me-2"><i class="bi bi-check-circle"></i> ${tech}</span>`
    )
    .join("");
}

// Jalankan fungsi detail saat halaman dimuat
renderProjectDetail();
