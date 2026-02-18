import express from "express";

const router = express.Router();

/* GET home page. */
router.get("/", (_, res, __) => {
	res.render("index");
});

module.exports = router;
