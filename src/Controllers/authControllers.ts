import { Request, Response } from "express";
import { seedUsers } from "../data/seed";

export const renderLogin = (req: Request, res: Response) => {
  const errorMsg = req.query.q === "invalid" ? "Invalid username or password" : 
                   req.query.q === "need-login" ? "Please login to continue" : null;
  res.render("index", { error: errorMsg });
};

export const handleLogin = (req: Request, res: Response) => {
  const username = (req.body.username ?? "").toString().trim();
  const password = (req.body.password ?? "").toString();

  const user = seedUsers.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) return res.redirect("/?q=invalid");

  req.session.userId = user.id;
  req.session.username = user.username;
  res.redirect("/todos");
};

export const handleLogout = (req: Request, res: Response) => {
  req.session.destroy(() => res.redirect("/"));
};