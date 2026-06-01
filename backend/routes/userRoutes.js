const express = require("express");
const router = express.Router();

const pool = require("../db");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRole = require("../middleware/roleMiddleware");


// ADMIN → VIEW USERS
router.get(
  "/",
  authMiddleware,
  authorizeRole("admin"),
  async (req, res) => {

    try {

      const { page = 1, limit = 5, search = "" } = req.query;

      const offset = (page - 1) * limit;

      const query = `
        SELECT id,name,email,age,mobile,role
        FROM users
        WHERE name ILIKE $1
        OR email ILIKE $1
        ORDER BY id DESC
        LIMIT $2 OFFSET $3
      `;

      const countQuery = `
        SELECT COUNT(*)
        FROM users
        WHERE name ILIKE $1
        OR email ILIKE $1
      `;

      const result = await pool.query(
        query,
        [`%${search}%`, limit, offset]
      );

      const countResult = await pool.query(
        countQuery,
        [`%${search}%`]
      );

      res.status(200).json({
        users: result.rows,
        total: parseInt(countResult.rows[0].count)
      });

    } catch (err) {

      res.status(500).json({
        message: "Server error"
      });

    }
  }
);


// USER → OWN PROFILE
router.get(
  "/me",
  authMiddleware,
  async (req, res) => {

    try {

      const result = await pool.query(
        `SELECT id,name,email,age,mobile,role
         FROM users
         WHERE id=$1`,
        [req.user.id]
      );

      res.status(200).json(result.rows[0]);

    } catch (err) {

      res.status(500).json({
        message: "Server error"
      });

    }
  }
);


// UPDATE PROFILE
router.put(
  "/me",
  authMiddleware,
  async (req, res) => {

    try {

      const { name, age, mobile } = req.body;

      if (!name || !mobile) {
        return res.status(400).json({
          message: "All fields are required"
        });
      }

      if (mobile.length !== 10) {
        return res.status(400).json({
          message: "Invalid mobile number"
        });
      }

      const result = await pool.query(
        `UPDATE users
         SET name=$1, age=$2, mobile=$3
         WHERE id=$4
         RETURNING *`,
        [name, age, mobile, req.user.id]
      );

      res.status(200).json(result.rows[0]);

    } catch (err) {

      res.status(500).json({
        message: "Server error"
      });

    }
  }
);


// ADMIN DELETE
router.delete(
  "/:id",
  authMiddleware,
  authorizeRole("admin"),
  async (req, res) => {

    try {

      await pool.query(
        "DELETE FROM users WHERE id=$1",
        [req.params.id]
      );

      res.status(200).json({
        message: "User deleted"
      });

    } catch (err) {

      res.status(500).json({
        message: "Server error"
      });

    }
  }
);

module.exports = router;