const { requirePermission } = require("../../middlewares/admin/auth.middleware");
const Controller=require("../../controller/admin/account.controller");
const validate = require("../../validates/admin/account.validate")
const express=require("express");
const router=express.Router();
// const storageMulter = require("../../helpers/storageMulter");
const uploadCloud=require("../../middlewares/admin/uploadCloud.middleware");
const multer = require('multer')
const upload = multer();
router.get("/", requirePermission("accounts-view"), Controller.index);
router.patch("/change-status/:status/:id", requirePermission("accounts-edit"), Controller.changeStatus);
router.delete("/delete/:id", requirePermission("accounts-delete"), Controller.deleteItem);
router.get("/create", requirePermission("accounts-create"), Controller.create);
router.post("/create", requirePermission("accounts-create"),
    upload.single('avatar'),
    uploadCloud.upload,
    validate.createPost,
    Controller.createPost);
router.get("/edit/:id", requirePermission("accounts-edit"), Controller.edit);
router.patch("/edit/:id", requirePermission("accounts-edit"),
    upload.single('avatar'),
    uploadCloud.upload,
    validate.editPatch,
    Controller.editPatch);
module.exports=router;
