const express = require("express");
const path = require("path");
const hbs = require("hbs");

const app = express();
const PORT = 3000;

// Set view engine
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));

// Register partials (opsional)
hbs.registerPartials(path.join(__dirname, "views/partials"));

// Static files
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.get("/", (req, res) => {
  res.render("home", { title: "Home", layout: "layout/main" });
});

app.get("/contact", (req, res) => {
  res.render("contact", { title: "Contact", layout: "layout/main" });
});

app.get("/myproject", (req, res) => {
  res.render("myproject", { title: "My Project", layout: "layout/main" });
});
app.get("/listproject", (req, res) => {
  res.render("listproject", { title: "Add my project", layout: "layout/main" });
});

// 404 fallback
app.use((req, res) => {
  res.status(404).render("404", { title: "404 - Not Found", layout: "layout/main" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
