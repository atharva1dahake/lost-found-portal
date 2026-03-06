const express = require("express");
const { Pool } = require("pg");

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

// PostgreSQL Connection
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

// Add Item API
app.post("/add", async (req, res) => {
  try {

    console.log("Received Data:", req.body);

    const { title, description, location, type } = req.body;

    const result = await pool.query(
      "INSERT INTO items(title, description, location, type) VALUES($1,$2,$3,$4)",
      [title, description, location, type]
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

// Get Items API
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

// Start Server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});