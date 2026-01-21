const express = require("express");
const cors = require("cors");
const usersRouter = require("./routers/usersRouter");
const app = express();

const port = 4000;

app.use(cors());
app.use(express.json());

app.use("/users", usersRouter)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}!`);
});