import express from "express";
import auth, {RequestWithUser} from "../middleware/auth";
import mongoose from "mongoose";
import Task from "../models/Task";
import User from "../models/User";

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
});

tasksRouter.get("/", auth, async (req, res, next) => {
    const user = (req as RequestWithUser).user;
    try {
        const tasksOfOneUser = await Task.find({user: user._id});
        res.send(tasksOfOneUser);
    }catch (error) {
        next(error);
    }
});

tasksRouter.delete("/:id", auth, async (req, res, next) => {
    const user = (req as RequestWithUser).user;
    const { id } = req.params;

    if (!id || !mongoose.Types.ObjectId.isValid(id as string)) return res.status(400).send( {message:"Invalid ID"});
    try {
        const deleteTask = await Task.findOneAndDelete({_id: id, user: user._id});
        if (!deleteTask) return res.status(403).send({message:"This task yuo doesn't delete"});
        res.send("success deleted task");
    }catch(err) {
        next(err);
    }
});

export default tasksRouter;