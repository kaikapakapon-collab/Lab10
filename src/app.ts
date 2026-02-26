import express from "express";
import session from "express-session";
import path from "path";
import { requireLogin } from "./middleware/requireLogin";

import { renderLogin, handleLogin, handleLogout } from "./Controllers/authControllers";
import { getTodos, postAddTodo, postDeleteTodo } from "./Controllers/todoControllers";

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(process.cwd(), "public")));
app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "views"));

app.use(
  session({
    secret: "replace-with-a-strong-secret",
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "lax", maxAge: 60 * 60 * 1000 }
  })
);

app.get("/", renderLogin);
app.post("/login", handleLogin);

app.get("/todos", requireLogin, getTodos);
app.post("/add", requireLogin, postAddTodo);
app.post("/delete", requireLogin, postDeleteTodo);
app.post("/logout", requireLogin, handleLogout);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});