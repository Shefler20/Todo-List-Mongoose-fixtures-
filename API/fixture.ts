import mongoose from "mongoose";
import config from "./config";
import User from "./models/User";
import Task from "./models/Task";


const run = async () => {
    await mongoose.connect(config.db);
    const db = mongoose.connection;

    try {
        await db.dropCollection('users');
        await db.dropCollection('tasks');
    }catch(err) {
        console.error("Error dropping collections:");
    }

    const [alica, bob] = await User.create([
        { username: "alice", password: "password1", token: "token1" },
        { username: "bob", password: "password2", token: "token2" }
    ]);

    await Task.create([
        {
            user: alica!._id,
            title: "Alice task 1",
            description: "Description for task 1",
            status: "new"
        },
        {
            user: alica!._id,
            title: "Alice task 2",
            description: "Description for task 2",
            status: "in_progress"
        },
        {
            user: bob!._id,
            title: "Bob task 1",
            description: "Bob's first task",
            status: "complete"
        }
    ]);

    await  db.close();
};

run().catch((error) => {console.log(error);});