import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req,res) => res.json({ok:true}));

app.post("/api/contact", (req,res) => {
  const { name, email, message } = req.body || {};
  if(!name || !email || !message){
    return res.status(400).json({message:"Missing fields"});
  }
  // In a real app, store in DB or send email here.
  console.log("New contact:", { name, email, message });
  res.json({message:"Thanks! I'll get back to you soon."});
});

app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
