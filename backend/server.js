require("dotenv").config();
const express=require("express");
const cors=require("cors");
const path=require("path");
const { protect } = require("./middlewares/authMiddleware");
const connectDB = require("./config/db");
const authRoutes=require("./routes/authRoutes");
const sessionRoutes = require("./routes/sessionRoutes"); 
const questionRoutes=require("./routes/QuestioRoutes");
const {generateInterviewQuestions,generateConceptExplanation}=require("./controllers/aiController")
const app=express();
connectDB()
app.use(
    cors()
)

app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "../uploads")));
app.use("/api/auth",authRoutes);
app.use("/api/sessions",sessionRoutes);
app.use("/api/questions",questionRoutes);
app.use("/api/ai/generate-questions", protect, generateInterviewQuestions); 
app.use("/api/ai/generate-explanation", protect, generateConceptExplanation); // ❌


// Start Server


const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));