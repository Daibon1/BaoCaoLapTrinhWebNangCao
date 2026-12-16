const { requirePermission } = require("../../middlewares/admin/auth.middleware");
const Controller = require("../../controller/admin/job.controller");
const validate = require("../../validates/admin/job.validate.js")
const express = require("express");
const uploadCloud=require("../../middlewares/admin/uploadCloud.middleware");
const router = express.Router();
// const storageMulter = require("../../helpers/storageMulter");

const multer = require('multer')
const upload = multer();
router.get("/", requirePermission("jobs-view"), Controller.index);
router.get("/api", requirePermission("jobs-view"), Controller.indexApi);
router.patch("/change-status/:status/:id", requirePermission("jobs-edit"), Controller.changeStatus);
router.patch("/change-multi", Controller.changeMulti);
router.delete("/delete/:id", requirePermission("jobs-delete"), Controller.deleteItem);
router.get("/create", requirePermission("jobs-create"), Controller.create);
router.post("/create", requirePermission("jobs-create"),
    upload.single('thumbnail'),
    uploadCloud.upload,
    validate.createPost,
    Controller.createPost);
router.get("/edit/:id", requirePermission("jobs-edit"), Controller.edit);
router.patch("/edit/:id", requirePermission("jobs-edit"),
    upload.single('thumbnail'),
    uploadCloud.upload,
    validate.createPost,
    Controller.editPatch);
router.get("/detail/:id", requirePermission("jobs-view"), Controller.detail);
module.exports = router;