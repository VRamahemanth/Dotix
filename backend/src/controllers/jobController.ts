import { PrismaClient } from "../generated/prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

export const getJobs = async (req: Request, res: Response) => {
  const jobs = await prisma.job.findMany();
  res.json(jobs);
};

export const createJob = async (req: Request, res: Response) => {
  const { title, description } = req.body;
  const job = await prisma.job.create({
    data: { title, description },
  });
  res.json(job);
};
