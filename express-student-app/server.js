const express = require("express");
const app = express();
const PORT = 8080;

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

let notes = [
  { id: 1, title: "Learn Express Routing", content: "Practice GET and POST methods." },
  { id: 2, title: "Integrate EJS", content: "Render dynamic data inside HTML templates." }
];

// Route 1 (GET): Home Page
app.get("/", function (req, res) {
  res.render("index", { studentName: "Aspiring Full-Stack Dev", totalNotes: notes.length });
});

// Route 2 (GET): About Page
app.get("/about", function (req, res) {
  res.render("about");
});

// Route 3 (GET): View All Notes Page
app.get("/notes", function (req, res) {
  res.render("notes", { notesList: notes });
});

// Route 4 (POST): Add a New Note
app.post("/add-note", function (req, res) {
  const newNote = {
    id: Date.now(),
    title: req.body.title,
    content: req.body.content
  };
  notes.push(newNote);
  res.redirect("/notes");
});

// Route 5 (POST): Delete a Note
app.post("/delete-note", function (req, res) {
  const noteId = Number(req.body.id);
  notes = notes.filter(function (note) {
    return note.id !== noteId;
  });
  res.redirect("/notes");
});

app.listen(PORT, function () {
  console.log(`Server running at http://localhost:${PORT}`);
});