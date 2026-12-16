const { requirePermission } = require("../../middlewares/admin/auth.middleware");
const express =require("express");
const router = express.Router();
const Controller = require("../../controller/admin/role.controller");
router.get("/", requirePermission("roles-view"), Controller.index);
// [GET] /admin/roles/create
router.get("/create", requirePermission("roles-create"), Controller.create);
//[POST] /admin/roles/create
router.post("/create", requirePermission("roles-create"), Controller.createPost);
//[GET] /admin/roles/edit/:id
router.get("/edit/:id", requirePermission("roles-edit"), Controller.edit);
//[PATCH] /admin/roles/edit/:id
router.patch("/edit/:id", requirePermission("roles-edit"), Controller.editPatch);
//[GET] /admin/roles/detail/:id
router.get("/detail/:id", requirePermission("roles-view"), Controller.detail);
//[DELETE] /admin/roles/delete/:id
router.delete("/delete/:id", requirePermission("roles-delete"), Controller.delete);
//[GET] /admin/roles/permissions
router.get("/permissions", requirePermission("roles-permissions"), Controller.permissions);
// [PATCH] /admin/roles/permissions
router.patch("/permissions", requirePermission("roles-permissions"), Controller.permissionsPatch);
module.exports = router;
