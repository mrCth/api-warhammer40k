const express = require("express");
const router = express.Router();
const db = require("../config/db");


// ✅ GET ทั้งหมด
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM characters");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ✅ GET by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query(
      "SELECT * FROM characters WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ✅ POST (เพิ่มตัวละคร)
router.post("/", async (req, res) => {
  try {
    const { name, faction, role, image_url, description } = req.body;

    const [result] = await db.query(
      `INSERT INTO characters (name, faction, role, image_url, description)
       VALUES (?, ?, ?, ?, ?)`,
      [name, faction, role, image_url, description]
    );

    res.json({
      message: "Character added",
      id: result.insertId
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ✅ PUT (แก้ไข)
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, faction, role, image_url, description } = req.body;

    await db.query(
      `UPDATE characters 
       SET name=?, faction=?, role=?, image_url=?, description=?
       WHERE id=?`,
      [name, faction, role, image_url, description, id]
    );

    res.json({ message: "Updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ✅ DELETE
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM characters WHERE id = ?", [id]);

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;