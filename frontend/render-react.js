const { createElement } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { register } = require("esbuild-register/dist/node");

register({ extensions: [".ts", ".tsx"], jsx: "automatic" });

module.exports = (filename, props, callback) => {
    let markup;
    try {
        const { default: Page } = require(filename);
        markup = renderToStaticMarkup(createElement(Page, props));
    } catch (error) {
        return callback(error);
    }
    callback(null, "<!DOCTYPE html>" + markup);
};
