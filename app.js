const express = require("express");
const app = express();
const PORT = 3000;


app.use(express.json());

// Array en memoria con frases motivacionales
let quotes = [
  "El éxito es la suma de pequeños esfuerzos repetidos día tras día.",
  "Cree en ti y todo será posible.",
  "El fracaso es solo la oportunidad de comenzar de nuevo con más experiencia.",
  "Nunca es tarde para luchar por tus sueños.",
  "La disciplina es el puente entre metas y logros."
];

// esto devuelve todas las frases
app.get("/random/quotes", (req, res) => {
  res.json({ total: quotes.length, quotes });
});

// GET /random/quotes/random → devuelve una frase aleatoria
app.get("/random/quotes/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  res.json({ quote: quotes[randomIndex] });
});

//agregar una nueva frase
app.post("/random/quotes", (req, res) => {
  const { quote } = req.body;
  if (!quote || typeof quote !== "string") {
    return res.status(400).json({ error: "Debes enviar una frase válida." });
  }
  quotes.push(quote);
  res.status(201).json({ message: "Frase agregada con éxito", quote });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
