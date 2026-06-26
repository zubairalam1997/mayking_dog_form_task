const express = require("express");
const { getDogs, registerDog } = require("../controllers/dogController");

const router = express.Router();

router.post("/register-dog", registerDog);
router.get("/dogs", getDogs);

module.exports = router;
