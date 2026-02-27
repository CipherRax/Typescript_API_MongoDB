import * as dotenv from "dotenv";
dotenv.config();

import type { Request, Response } from "express";
const express = require("express")
import { User } from "./types/IUser";
import connectDB from "./database/mongoDB";
import mongoose from "mongoose";

const router = express.Router();
const app = express();
app.use(express.json());
app.use("/", router);

connectDB();

// 1. STORE (Create)
router.post("/users", async (req: Request, res: Response) => {
  const newUser = new User(req.body);
  const savedUser = await newUser.save();
  res.status(201).json(savedUser);
});

// 2. RETRIEVE (Read)
router.get("/users", async (req: Request, res: Response) => {
  const users = await User.find();
  // const users = await User.findById(id)
  res.json(users);
});

// 3. UPDATE
router.put("/users/:id", async (req: Request, res: Response) => {
  const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updatedUser);
});

// 4. DELETE
router.delete("/users/:id", async (req: Request, res: Response) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
});

//debug the db-collection-name
router.get("/debug-db", (req: Request, res: Response) => {
  res.json({
    databaseName: mongoose.connection.name,
    collectionName: User.collection.name,
  });
});

app.listen(3000, () => console.log("Server is up from port 3000  now ..."));
