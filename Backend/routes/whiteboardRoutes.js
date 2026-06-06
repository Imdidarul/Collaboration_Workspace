const express = require("express")
const router = express.Router()
const whiteBoardController = require("../controller/whiteBoardController")

router.post("/saveWhiteboard",whiteBoardController.saveWhiteboard)
// router.get("/getWhiteboard",whiteBoardController.getWhiteboard)

module.exports = router