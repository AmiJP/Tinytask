import express from "express";
import { generateShareLink } from "../controller/shareLink";
import { isAuthenticated } from "../middleware/isAuthenticated";
import { getSharedTasks } from "../controller/getTaskByShareToken";
import { validateBody } from "../middleware/validate";
import { generateShareSchema } from "../schema";


const router = express.Router();

router.post("/create", 
  isAuthenticated, 
  async (req, res) => {
  const userId = (req.user as any).id;
  const result = await generateShareLink(userId);
  res.send(result)
});


router.get("/:token", async (req, res) => {
  const { token } = req.params;
  const result = await getSharedTasks(token);
  res.send(result)
});

export { router as shareRouter };
