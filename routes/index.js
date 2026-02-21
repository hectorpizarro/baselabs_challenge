import express from "express";

const router = express.Router();

/* GET home page. */
router.get("/", (_, response, __) => {
	response.render("index");
});

export default router;
