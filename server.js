const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;


// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let comments = [];

// Obtener comentarios
app.get("/api/comments", (req, res) => {
  res.json(comments);
});

// Guardar comentario
app.post("/api/comments", (req, res) => {
  const { name, message } = req.body;

  if (!name || !message) {
    return res.status(400).json({ error: "Todos los campos son obligatorios" });
  }

const newComment = {
  id: Date.now(),
  name,
  message,
  date: new Date().toLocaleString()
};

  comments.push(newComment);
  res.json(newComment);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
