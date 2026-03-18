const express = require("express");
const { createRepo, listRepos } = require("../controllers/repoController");

const router = express.Router();

router.post("/", createRepo);
router.get("/", listRepos);

module.exports = router;
