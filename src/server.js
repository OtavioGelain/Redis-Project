import "dotenv/config";
import express from "express";
import BullBoard from "bull-board";
import UserController from "./app/controllers/UserController.js"; 
import Queue from "./app/lib/Queue.js";

const app = express()
BullBoard.setQueues(
    Queue.queues.map(queue => queue.bull)
)
app.use("/admin/queues", BullBoard.UI)

app.use(express.json())

app.post("/users", UserController.store)

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`)
}) 