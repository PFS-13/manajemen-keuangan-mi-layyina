import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Aktifkan CORS
app.use(cors({
  origin: "http://localhost:5173" // izinkan hanya frontend React
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API SPP berjalan 🚀");
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
