import express from "express";

const router = express.Router();

/* GET users listing. */
router.get("/", (_, res, __) => {
	res.send("respond with a resource");
});

module.exports = router;
