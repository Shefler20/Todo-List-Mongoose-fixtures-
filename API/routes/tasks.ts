import express from "express";
import auth, {RequestWithUser} from "../middleware/auth";
import mongoose from "mongoose";
import Task from "../models/Task";

const tasksRouter = express.Router();

tasksRouter.post("/",auth, async (req, res, next) => {
    const user = (req as RequestWithUser).user;
    try {
        const newTask = new Task({
            user: user._id,
            title: req.body.title,
            description: req.body.description,
            status: req.body.status,
        });
        await newTask.save();
        res.send(newTask);
    }catch(err) {
        if (err instanceof mongoose.Error.ValidationError) {
            return res.status(400).send(err);
        }
        next(err);
    }
})

export default tasksRouter;