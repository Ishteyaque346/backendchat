import "dotenv/config";
import express from "express";
import { json } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import connection from "./db/db.js";
import userRoute from "./routes/userRoute.js";
import avatarRoute from "./routes/avatarRoute.js";
import createWebSocketServer from "./wsServer.js";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

// database connection
connection();
app.use(json());
app.use(cookieParser());

//middlewares
app.use(json());
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:4000",
    "https://swifty-chatty-appy.onrender.com"
];

const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no origin (e.g. mobile apps, curl, server-to-server)
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    // Explicitly reject other origins
    return callback(new Error("Not allowed by CORS"));
  },
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  optionsSuccessStatus: 204,
  credentials: true,
};
app.use(cors(corsOptions));
// Convert CORS origin errors into 403 responses for clearer client feedback
app.use((err, req, res, next) => {
  if (err && err.message === "Not allowed by CORS") {
    return res.status(403).json({ error: "CORS Error: Origin not allowed" });
  }
  return next(err);
});

app.use("/api/user", userRoute);
app.use("/api/avatar", avatarRoute);
const port = process.env.PORT || 8000;
const server = app.listen(port, () => console.log(`Application Running on Port ${port}`));

createWebSocketServer(server); 
const frontendDist = join(__dirname, "frontend", "dist");
app.use(express.static(frontendDist));

app.get(/.*/, (req, res) => {
  const indexPath = join(frontendDist, "index.html");
  res.sendFile(indexPath, (err) => {
    if (err) {
      console.error("Error sending file:", err);
      res.status(404).send("Not Found");
    }
  });
});