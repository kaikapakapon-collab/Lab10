import { Request, Response } from "express";
import { getTodoItems, addTodo, deleteTodo } from "../data/seed";

export const getTodos = (req: Request, res: Response) => {
  res.render("list", {
    listTitle: "Today",
    items: getTodoItems(),
    username: req.session.username,
  });
};

export const postAddTodo = (req: Request, res: Response) => {
  const name = (req.body.newItem ?? "").toString().trim();
  if (name) addTodo(name);
  res.redirect("/todos");
};

export const postDeleteTodo = (req: Request, res: Response) => {
  const id = Number(req.body.checkbox);
  if (!Number.isNaN(id)) deleteTodo(id);
  res.redirect("/todos");
};