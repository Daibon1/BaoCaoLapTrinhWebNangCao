const express = require("express");
const router = express.Router();
const Controller = require("../../controller/client/users.controller");
router.get("/not-friend", Controller.notFriend);
router.get("/request", Controller.request);
router.get("/accept",Controller.accept);
router.get("/friends", Controller.friends);
module.exports = router;