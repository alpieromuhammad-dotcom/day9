// LocalStorage
function getProjectsFromStorage() {
  const projects = localStorage.getItem('projects');
  return projects ? JSON.parse(projects) : [];
}
function saveProjectsToStorage(projects) {
  localStorage.setItem('projects', JSON.stringify(projects));
}

// Hitung durasi
function calculateDuration(start, end) {
  if (!start || !end) return '-';
  const diffMs = new Date(end) - new Date(start);
  if (diffMs < 0) return '-';
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays < 7) return `${diffDays} hari`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} minggu`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} bulan`;
  return `${Math.floor(diffDays / 365)} tahun`;
}




// Fungsi delete project dari localStorage
function deleteProject(id) {
  let projects = getProjectsFromStorage();
  projects = projects.filter(p => p.id !== id);
  saveProjectsToStorage(projects);
  renderAllProjects(); // refresh tampilan
}

// Baca detail project di detail.html
function renderProjectDetail() {
  const titleEl = document.getElementById("project-title");
  if (!titleEl) return;

  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get("id");

  const allProjects = getProjectsFromStorage();
  const project = allProjects.find(p => p.id == id);

  if (project) {
    document.getElementById("project-title").textContent = project.name;
    document.getElementById("project-image").src = project.image;
    document.getElementById("project-date").textContent = `${project.startDate} - ${project.endDate}`;
    document.getElementById("project-duration").textContent = calculateDuration(project.startDate, project.endDate);
    document.getElementById("project-tech").textContent = project.technologies?.join(", ") || "-";
    document.getElementById("project-detail").textContent = project.description;
  } else {
    titleEl.textContent = "Project tidak ditemukan";
  }
}

// Form tambah project
const projectForm = document.getElementById("projectForm");
if (projectForm) {
  projectForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("projectName").value.trim();
    const startDate = document.getElementById("startDate").value;
    const endDate = document.getElementById("endDate").value;
    const description = document.getElementById("description").value.trim();
    const techs = Array.from(document.querySelectorAll("input[name='tech']:checked")).map(cb => cb.value);

    // baca gambar
    const imageFile = document.getElementById("imageUpload").files[0];
    const imageBase64 = imageFile ? await readImage(imageFile) : "default-image.png";

    const newProject = { 
      id: "proj-" + Date.now(),  // id unik
      name, 
      startDate, 
      endDate, 
      description, 
      technologies: techs, 
      image: imageBase64 
    };

    const projects = getProjectsFromStorage();
    projects.push(newProject);
    saveProjectsToStorage(projects);
    renderAllProjects();
    projectForm.reset();
  });
}

// Fungsi baca file gambar → base64
function readImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = err => reject(err);
    reader.readAsDataURL(file);
  });
}

// Auto-render
renderAllProjects();
renderProjectDetail();
