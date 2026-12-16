const express = require("express");
const request = require("supertest");
const api = require("../middlewares/api");
const sendPageData = require("../helpers/pageData");
const { requirePermission } = require("../middlewares/admin/auth.middleware");

const app = express();
app.set("json replacer", api.serialize);
app.use("/api", api.pageRequest);
app.get("/api/jobs", (req, res) => {
    req.flash = () => ({ success: ["Đã lưu"] });
    res.locals.user = { _id: "u1", fullName: "An", tokenUser: "private" };
    res.locals.miniSavedJobs = { jobIds: ["j1"] };
    sendPageData(res, {
        jobs: [{ _id: "j1", owner: { password: "private", token: "private" } }]
    });
});
app.get("/api/user/info", (req, res) => res.redirect("/user/login"));
app.post("/api/user/login", (req, res) => res.redirect("/"));
app.get("/api/admin/account", (req, res, next) => {
    res.locals.role = { permissions: ["jobs-view"] };
    next();
}, requirePermission("accounts-view"), (req, res) => res.json({ accounts: [] }));

test("JSON giữ ID, thông báo và việc đã lưu, loại bỏ thông tin đăng nhập", async () => {
    const { body } = await request(app).get("/api/jobs").expect(200).expect("Cache-Control", "no-store");
    expect(body.user).toEqual({ _id: "u1", id: "u1", fullName: "An" });
    expect(body.jobs[0]).toEqual({ _id: "j1", id: "j1", owner: {} });
    expect(body.miniSavedJobs).toEqual({ jobIds: ["j1"], totalSavedJobs: 1 });
    expect(body.messages.success).toEqual(["Đã lưu"]);
});

test("React nhận URL đăng nhập, form vẫn chuyển trang qua HTTP", async () => {
    await request(app).get("/api/user/info").set("Accept", "application/json")
        .expect(200, { redirect: "/user/login" });
    await request(app).post("/api/user/login").expect(302).expect("Location", "/");
});

test("Quyền xem việc làm không cấp quyền đọc danh sách tài khoản", async () => {
    await request(app).get("/api/admin/account").expect(403);
});
