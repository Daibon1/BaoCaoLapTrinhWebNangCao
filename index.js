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
const moment = require('moment');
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
// Biến toàn cục
app.locals.prefixAdmin = 'admin';
app.locals.moment = moment;
const renderReact = require('./frontend/render-react');
app.locals.renderReact = renderReact;
app.engine('jsx', renderReact.engine);
app.engine('tsx', renderReact.engine);
app.set('view engine', 'pug');
app.set('views', [path.join(__dirname, 'frontend'), path.join(__dirname, 'views')]);
//Dùng file tĩnh
// console.log(__dirname);
app.use(express.static(`${__dirname}/public`));
route(app);
routeAdmin(app);
server.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
})
