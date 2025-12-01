import express from 'express';
import { addTask } from '../controller/addTask';
import { isAuthenticated } from '../middleware/isAuthenticated';
import { deleteTask } from '../controller/deleteTask';
import { getTask } from '../controller/getTask';
import { getTasks } from '../controller/getTasks';
import { updateTask } from '../controller/updateTask';
import { validateBody, validateParams } from '../middleware/validate';
import { createTaskSchema, idParamSchema, updateTaskSchema } from '../schema';
import redisClient from '../middleware/redisClient';



const router = express.Router();
router.post("/create",validateBody(createTaskSchema), isAuthenticated, async (req, res) => {
    try {
        const userId = (req.user as any)?.id;

        if (!userId) {
            return res.status(401).json({ message: "User not authenticated" });
        }

        const { title, notes, status } = req.body;
        const result = await addTask(userId, title, notes, status);

        res.status(201).json(result);
    } catch (error: any) {
        res.status(500).json({ message: "Error creating task", error: error.message });
    }
});

router.delete("/:taskId", isAuthenticated, async (req, res) => {
    try {
        const userId = (req.user as any)?.id
        const taskId = req.params.taskId
        const result = await deleteTask(userId, taskId);
        
        res.send(result)

    } catch (error) {
        console.log(error)
    }
})

router.get("/:taskId", isAuthenticated, async(req,res) => {
    const userId = (req.user as any)?.id
     const taskId = req.params.taskId
     const result = await getTask(userId,taskId);
     res.send(result)
})

router.get("/", isAuthenticated, async(req, res) => {
    const userId = (req.user as any)?.id
    const result = await getTasks(userId);
    res.send(result)
        
})

router.put("/:id", validateParams(idParamSchema), validateBody(updateTaskSchema), isAuthenticated, async (req, res) => {
  const userId = (req.user as any)?.id;
  const taskId = req.params.id; // works fine now
  const { title, notes, status } = req.body;

  const result = await updateTask(userId, taskId, title, notes, status);
  res.send(result);
});

export { router as taskRouter };
