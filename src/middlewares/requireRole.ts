import { Response, NextFunction } from "express";
import { AuthRequest } from "./auth";
import { Role } from "../generated/prisma/client";

export const requireRole = (...roles: Role[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.userRole || !roles.includes(req.userRole)) {
      res.status(403).json({ error: "You do not have permission to do this" });
      return;
    }
    next();
  };
};
