const express = require("express");
const { Pool } = require("pg");
const cors = require("cors");
const multer = require("multer");

const app = express();

app.use(cors());

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

/* =========================
   Image Upload Setup
========================= */

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "public/uploads");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

/* =========================
   PostgreSQL Connection
========================= */

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "lostfound",
  password: "Atharva21@",
  port: 5432
});

// Test DB Connection
pool.connect((err, client, release) => {
  if (err) {
    return console.error("Database connection error:", err.stack);
  }
  console.log("Database Connected Successfully");
  release();
});

/* =========================
   Add Item API
========================= */

app.post("/add", upload.single("image"), async (req, res) => {
  try {

    console.log("Received Data:", req.body);

    const { title, description, location, type } = req.body;

    const image = req.file ? req.file.filename : null;

    await pool.query(
      "INSERT INTO items(title, description, location, type, image, status) VALUES($1,$2,$3,$4,$5,$6)",
      [title, description, location, type, image, "Open"]
    );

    console.log("Item Inserted Successfully");

    res.json({
      success: true,
      message: "Item Added Successfully"
    });

  } catch (err) {

    console.error("Insert Error:", err);

    res.status(500).json({
      success: false,
      error: err.message
    });

  }
});

/* =========================
   Get Items API
========================= */

app.get("/items", async (req, res) => {

  try {

    const result = await pool.query(
      "SELECT * FROM items ORDER BY id DESC"
    );

    res.json(result.rows);

  } catch (err) {

    console.error("Fetch Error:", err);

    res.status(500).json({
      success: false,
      error: err.message
    });

  }

});

/* =========================
   Claim Item API
========================= */

app.post("/claim/:id", async (req, res) => {

  try {

    const id = req.params.id;

    await pool.query(
      "UPDATE items SET status='Claimed' WHERE id=$1",
      [id]
    );

    res.json({
      success: true,
      message: "Item Claimed"
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      success: false
    });

  }

});

/* =========================
   Start Server
========================= */

app.listen(5000, () => {
  console.log("Server running on http://localhost:3000");

  
});