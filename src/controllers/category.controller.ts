import { Response } from "express";
import { prisma } from "../lib/prisma";
import { AuthRequest } from "../middlewares/auth";

export const getCategories = async (req: AuthRequest, res: Response) => {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { name: "asc" },
    });
    res.json(categories);
  } catch (error) {
    console.error("Get categories error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const createCategory = async (req: AuthRequest, res: Response) => {
  try {
    const { name, icon } = req.body;

    if (!name) {
      res.status(400).json({ error: "Name is required" });
      return;
    }

    const existing = await prisma.category.findUnique({ where: { name } });

    if (existing) {
      res.status(400).json({ error: "Category already exists" });
      return;
    }

    const category = await prisma.category.create({
      data: { name, icon },
    });

    res.status(201).json(category);
  } catch (error) {
    console.error("Create category error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const deleteCategory = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const category = await prisma.category.findUnique({
      where: { id } as { id: string },
    });

    if (!category) {
      res.status(404).json({ error: "Category not found" });
      return;
    }

    await prisma.category.delete({ where: { id } as { id: string } });

    res.json({ message: "Category deleted" });
  } catch (error) {
    console.error("Delete category error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
