function renderAllProjects() {
  const projectList = document.getElementById("projectList");
  if (!projectList) return;

  let projects = getProjectsFromStorage();

  // 🔎 Ambil nilai filter & sort
  const filterTech = document.getElementById("techFilter")?.value || "";
  const sortBy = document.getElementById("sortBy")?.value || "newest";

  // 🔎 FILTER → hanya tampilkan project sesuai teknologi
  if (filterTech) {
    projects = projects.filter(p => p.technologies && p.technologies.includes(filterTech));
  }

  // 🔎 SORT
  projects.sort((a, b) => {
    if (sortBy === "newest") return new Date(b.startDate) - new Date(a.startDate);
    if (sortBy === "oldest") return new Date(a.startDate) - new Date(b.startDate);

    const durA = new Date(a.endDate) - new Date(a.startDate);
    const durB = new Date(b.endDate) - new Date(b.startDate);

    if (sortBy === "longest") return durB - durA;
    if (sortBy === "shortest") return durA - durB;

    return 0;
  });

  // 🔄 Render pakai map
  projectList.innerHTML = projects.map(project => `
    <div class="col-md-6 mb-4">
      <div class="card h-100 shadow-sm">
        <img src="${project.image}" class="card-img-top" alt="${project.name}" style="height:200px;object-fit:cover;">
        <div class="card-body">
          <h5 class="card-title">
            <a href="detail.html?id=${project.id}" class="text-decoration-none text-dark">${project.name}</a>
          </h5>
          <p class="card-text"><strong>Durasi:</strong> ${calculateDuration(project.startDate, project.endDate)}</p>
          <p class="card-text">${project.description.substring(0,100)}...</p>
          <p class="card-text"><strong>Tech:</strong> ${project.technologies.join(", ")}</p>
          <button class="btn btn-danger btn-sm" onclick="deleteProject('${project.id}')">Delete</button>
        </div>
      </div>
    </div>
  `).join("");
}

// 🔄 Event listener untuk dropdown filter & sort
document.getElementById("techFilter")?.addEventListener("change", renderAllProjects);
document.getElementById("sortBy")?.addEventListener("change", renderAllProjects);

// Render otomatis saat load
renderAllProjects();
