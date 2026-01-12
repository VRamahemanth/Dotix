import { Router } from "express";
import { getJobs, createJob } from "../controllers/jobController";

const router = Router();

router.get("/", getJobs);
router.post("/", createJob);

export default router;
