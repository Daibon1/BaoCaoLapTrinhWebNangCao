const privateFields = new Set([
    "password", "token", "tokenUser", "otp", "googleId", "githubId", "facebookId", "__v"
]);

// JSON của Mongoose không bao gồm thuộc tính ảo id.
exports.serialize = (key, value) => {
    if (privateFields.has(key)) return undefined;
    if (value?._id && !value.id) return { ...value, id: value._id };
    return value;
};

exports.pageRequest = (req, res, next) => {
    res.set("Cache-Control", "no-store");
    // React tự điều hướng khi tải dữ liệu. Form và OAuth dùng chuyển hướng HTTP.
    if (req.method === "GET" && req.get("Accept") === "application/json") {
        res.redirect = location => {
            const url = new URL(location, "http://localhost");
            const redirect = url.pathname + url.search;
            if (redirect === req.originalUrl.slice(4) || redirect.startsWith("//")) {
                return res.status(400).json({ message: "Không thể tải trang." });
            }
            return res.json({ redirect });
        };
    }
    next();
};
