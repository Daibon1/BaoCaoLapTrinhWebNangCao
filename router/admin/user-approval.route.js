const { requirePermission } = require("../../middlewares/admin/auth.middleware");
const express = require("express");
const router = express.Router();
const Controller = require("../../controller/admin/user-approval.controller");
router.get("/", requirePermission("user-approval-view"), Controller.index);
router.patch("/change-status/:id", requirePermission("user-approval-edit"), Controller.changeStatus);
module.exports = router;
