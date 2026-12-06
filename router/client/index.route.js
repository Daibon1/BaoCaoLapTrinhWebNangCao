const saveJobMiddleware = require("../../middlewares/client/savejob.middleware");
const homeRouter = require("./home.route");
const jobRouter = require("./job.route");
const categoryMiddleware = require("../../middlewares/client/category.middleware");
const searchRouter = require("./search.route");
const savedJobRouter = require("./saved-job.route");
const userRouter = require("./user.route")
const userMiddleware = require("../../middlewares/client/user.middleware");
const applicationRouter = require("./application.route");
const companyRouter = require("./company.route");
const employerRouter = require("./employer.route");
const aboutRouter = require("./about.route");
const chatRouter = require("./chat.route");
const usersRouter = require("./users.route");
const roomChatRouter = require("./rooms-chat.route");
const authMiddleware = require("../../middlewares/client/auth.middleware");
module.exports = (app) => {
    app.use(saveJobMiddleware.saveJob);
    app.use(categoryMiddleware.category);
    app.use(userMiddleware.userInfo);
    app.use("/", homeRouter);
    app.use("/jobs", jobRouter);
    app.use("/search", searchRouter);
    app.use("/saved-jobs", savedJobRouter);
    app.use("/user", userRouter);
    app.use("/applications",applicationRouter);
    app.use("/company",companyRouter);
    app.use("/employer", employerRouter);
    app.use("/about", aboutRouter);
    app.use("/chat",authMiddleware.requireAuth, chatRouter);
    app.use("/users",authMiddleware.requireAuth, usersRouter);
    app.use("/rooms-chat",authMiddleware.requireAuth, roomChatRouter);
}
