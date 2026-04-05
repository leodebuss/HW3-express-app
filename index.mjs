import express from "express";
import axios from "axios";
import { faker } from "@faker-js/faker";

const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("home");
});

app.get("/quotes", (req, res) => {
  const quote = {
    body: faker.lorem.sentence(),
    author: faker.person.fullName()
  };

  res.render("quotes", { quote });
});

app.get("/character", (req, res) => {
  res.render("character");
});

app.post("/character", async (req, res) => {
  const name = req.body.name;

  try {
    const response = await axios.get(
      `https://rickandmortyapi.com/api/character/?name=${name}`
    );

    res.render("results", { characters: response.data.results });
  } catch (err) {
    res.send("Character not found");
  }
});

app.get("/about", (req, res) => {
  res.render("about");
});

app.listen(3000, () => {
    console.log('server started');
});