const { requirePermission } = require("../../middlewares/admin/auth.middleware");
const Controller = require("../../controller/admin/job-category.controller");
const express = require("express");
const router = express.Router();
const multer = require('multer')
const upload = multer();
const validate = require("../../validates/admin/job-category.validate.js")
const uploadCloud = require("../../middlewares/admin/uploadCloud.middleware.js");
router.get("/", requirePermission("jobs-category-view"), Controller.index);
router.patch("/change-status/:status/:id", requirePermission("jobs-category-edit"), Controller.changeStatus);
router.delete("/delete/:id", requirePermission("jobs-category-delete"), Controller.deleteItem);
router.get("/create", requirePermission("jobs-category-create"), Controller.create);
router.post("/create", requirePermission("jobs-category-create"),
    upload.single('thumbnail'),
    uploadCloud.upload,
    validate.createPost,
    Controller.createPost);
router.get("/edit/:id", requirePermission("jobs-category-edit"), Controller.edit);
router.patch("/edit/:id", requirePermission("jobs-category-edit"),
    upload.single('thumbnail'),
    uploadCloud.upload,
    validate.createPost,
    Controller.editPatch);
router.get("/detail/:id", requirePermission("jobs-category-view"), Controller.detail);

module.exports = router;
