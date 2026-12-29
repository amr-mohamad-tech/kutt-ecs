const { Router } = require("express");

const router = Router();

router.get("/", (_, res) => res.json({ status: "ok" }));

module.exports = router;
