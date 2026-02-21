import express from "express";

const router = express.Router();

// Route for home page. Loads static html + backbone app.
// All app routing is handled in Backbone.
router.get("/", (_, response, __) => {
	response.render("index");
});

export default router;
