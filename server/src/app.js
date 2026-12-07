import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import userRouter from "./routes/user.routes.js";
import resourceRouter from "./routes/resource.routes.js";
import collectionRouter from "./routes/collection.routes.js";
import dashboardRouter from "./routes/dashboard.routes.js";
const app = express();

const corsOptions = {
    origin: (origin, callback) => {
        const allowed =
            !origin ||
            origin === "http://localhost:5173" ||
            /^https:\/\/knowledge-vault-[a-z0-9-]+\.vercel\.app$/.test(origin) ||
            /^https:\/\/knowledge-vault-[a-z0-9-]+-krishshah062021-7805s-projects\.vercel\.app$/.test(origin);

        if (allowed) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true
};

app.use(cors(corsOptions));

app.use(express.json());
app.use(cookieParser());
//Middleware should be added before the routes that depend on it.
app.get("/", (req, res) => {
  res.send("Knowledge Vault API is running 🚀");
});

app.use("/api/users", userRouter);
app.use("/api/resources", resourceRouter);
app.use("/api/v1/collections",collectionRouter)


app.use("/api/dashboard", dashboardRouter);
// //Agar koi request
// /api/users
// se start hoti hai
// to usse
// userRouter
// ke paas bhej do.

export { app };