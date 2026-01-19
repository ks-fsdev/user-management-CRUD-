const { name } = require("ejs");
const express = require("express");
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.urlencoded({ extended: true }));

let users = [];

app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("index", { users: users });
});

app.get("/addUser", (req, res) => {
  res.render("addUser");
});

app.post("/save-user", (req, res) => {
  const { name, email, img } = req.body;

  const userExists = users.some((user) => user.email === email);

  if (userExists) {
    return res.render("addUser", {
      error: "Email already registered!",
      input: req.body,
    });
  }

  users.push({ name, email, img });
  res.redirect("/");
});

app.post("/delete", (req, res) => {
  let { usermail } = req.body;
  users = users.filter((user) => user.email !== usermail);
  res.redirect("/");
});

app.post("/edit", (req, res) => {
  let { usermail } = req.body;
  let user = users.find((user) => user.email === usermail);
  let userIndex = users.findIndex((user) => user.email === usermail);
  res.render("edit", { user, userIndex });
  console.log(user);
});

app.post("/update-user", (req, res) => {
  let { userIndex, name, email, img } = req.body;
  let index = parseInt(userIndex);

  const userExists = users.some(
    (user, i) => i !== index && user.email === email,
  );

  if (userExists) {
    return res.render("edit", {
      error: "Email already registered!",
      input: req.body,
      user: users[index],
      userIndex,
    });
  }
  users.splice(index, 1, { name: name, email: email, img: img });
  res.redirect("/");
});

app.use((req, res) => {
  res.status(404).render("error");
});

app.listen(3500, () => {
  console.log("port live!");
});
