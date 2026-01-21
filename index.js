const express = require("express");
const app = express();
const cors = require("cors");
const port = process.env.PORT || 3000;
// middleware
app.use(cors());
app.use(express());

app.get("/", (req, res) => {
  req.send("hello mongodb");
});

app.listen(port, () => {
  console.log(`server is running on ${port}`);
});
