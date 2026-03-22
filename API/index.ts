import express from "express";
import * as mongoose from "mongoose";
import usersRouter from "./routes/users";
import tasksRouter from "./routes/tasks";
import config from "./config";


const app = express();
const port = 8000;

app.use(express.json());

app.use("/users", usersRouter);
app.use("/tasks", tasksRouter);

const run = async () => {
    await mongoose.connect(config.db);
    app.listen(port, () => {
        console.log(`Server started on port ${port}`);
    });
    process.on("exit", () => {
        mongoose.disconnect();
    })
};

run().catch(err => console.log(err));