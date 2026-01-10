console.log("Starting server... 0");

import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import authMiddleware from "./middleware/authMiddleware";
 import propertyRoutes from "./routes/propertyroutes";

console.log("Starting server... 1");

/* ROUTES */
import tenantRoutes from "./routes/tenantRoutes";
import managerRoutes from "./routes/managerRoutes";
import leasRoutes from "./routes/leaseRoutes";
import applicationRoutes from "./routes/applicationRoutes";
console.log("Starting server... 2");

/* CONFIG */
dotenv.config();
console.log("ENV loaded");

const app = express();
console.log("Express created");

app.use(express.json());
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" }));
app.use(morgan("common"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(cors());

console.log("Middlewares loaded");

/* ROUTES */
app.get("/", (req, res) => {
  res.send("This is home route");
});

console.log("Routes registered");

app.use("/applications",  applicationRoutes);
app.use("/properties", propertyRoutes);
app.use("/leases", leasRoutes);
app.use("/tenants", authMiddleware(["tenant"]), tenantRoutes);
app.use("/managers", authMiddleware(["manager"]), managerRoutes);

console.log("Protected routes registered");

const port = Number(process.env.PORT) || 3001;

console.log("About to start server on", port);

app.listen(port, "0.0.0.0", () => {
  console.log(`🚀 SERVER RUNNING ON PORT ${port}`);
});
