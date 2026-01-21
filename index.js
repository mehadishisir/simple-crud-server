const express = require("express");
const app = express();
const { MongoClient, ServerApiVersion } = require("mongodb");
const cors = require("cors");
const port = process.env.PORT || 3000;
// middleware
app.use(cors());
app.use(express());

// user: simpleDBUser
// pass: DE0mv8jOhE5YRjgc

const uri =
  "mongodb+srv://simpleDBUser:DE0mv8jOhE5YRjgc@cluster0.toblij9.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect();
    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!",
    );
  } finally {
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  req.send("hello mongodb");
});

app.listen(port, () => {
  console.log(`server is running on ${port}`);
});
