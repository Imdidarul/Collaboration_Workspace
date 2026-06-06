const express = require("express")
const router = express.Router()
const roomController = require("../controller/roomController")
const whiteboardController = require("../controller/whiteBoardController")

router.post("/createRoom",roomController.createRoom)
router.post("/verifyRoom",roomController.verifyRoom)
router.get("/getRoomId",roomController.returnRoomId)

router.post("/saveWhiteboard",whiteboardController.saveWhiteboard)
router.get("/loadWhiteboard",whiteboardController.loadWhiteboard)

module.exports = router