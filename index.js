const express = require('express');
//Dùng env
// process.on("unhandledRejection", (reason, promise) => {
//     console.log("========== ERROR ==========");
//     console.log(reason);
// });
const path = require('path');
require('dotenv').config();
const cookieParser = require('cookie-parser');
const session = require('express-session');
const flash = require('express-flash');
const {Server} = require('socket.io');
const http = require('http');
const passport = require("passport");
require("./config/passport");


const app = express();
const port = process.env.PORT;
// Railway chạy sau reverse proxy; cần tin proxy để cookie Secure/session hoạt động đúng.
app.set('trust proxy', 1);
let database = require("./config/database");
database.connect();
const route = require("./router/client/index.route");
const routeAdmin = require("./router/admin/index.route");
//flash
app.use(cookieParser('djgwdgjwudjjd'));
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 1000
  }
}));
// socket.io
const server = http.createServer(app);
const io = new Server(server);
global._io = io;


app.use(passport.initialize());
app.use(passport.session());
app.use(flash());
//end flash
// tinymce
app.use('/tinymce', express.static(path.join(__dirname, 'node_modules', 'tinymce')));
// Middleware để xử lý dữ liệu form
app.use(express.urlencoded({
  extended: true
}));
app.use(express.json());
//ghi đè method của form
const methodOverride = require('method-override');
app.use(methodOverride('_method'));
const apiMiddleware = require("./middlewares/api");
app.set("json replacer", apiMiddleware.serialize);
app.use(express.static(path.join(__dirname, "public")));

const api = express.Router();
api.use(apiMiddleware.pageRequest);
route(api);
routeAdmin(api);
api.use((req, res) => res.status(404).json({ message: "Không tìm thấy API." }));
api.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ message: "Không tải được dữ liệu." });
});
app.use("/api", api);

// Giữ URL callback đã đăng ký với các nhà cung cấp OAuth.
app.get(/^\/user\/(google|github|facebook)(\/callback)?$/, api);

const frontend = path.join(__dirname, "frontend", "dist");
app.use(express.static(frontend, { redirect: false }));
app.get("/{*page}", (req, res, next) => {
  if (!req.accepts("html") || path.extname(req.path)) return next();
  res.sendFile(path.join(frontend, "index.html"));
});

server.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
})
