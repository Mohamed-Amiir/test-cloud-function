import { healthModel } from "../models/health";
import { Request, Response } from "express";

export const healthCheck = (req: Request, res: Response) => {
  res.json(healthModel);
};
