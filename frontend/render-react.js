const path = require("node:path");
const { existsSync } = require("node:fs");
const { createElement } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { register } = require("esbuild-register/dist/node");

register({ jsx: "automatic" });

module.exports = (view, props, exportName) => {
    const basePath = path.join(__dirname, view);
    const filename = existsSync(basePath + ".tsx") ? basePath + ".tsx" : basePath + ".jsx";
    const components = require(filename);
    const Component = exportName ? components[exportName] : components.default || components;
    return renderToStaticMarkup(createElement(Component, props));
};

module.exports.engine = (filename, props, callback) => {
    let markup;
    try {
        const page = require(filename);
        const Page = page.default || page;
        markup = renderToStaticMarkup(createElement(Page, props));
    } catch (error) {
        return callback(error);
    }
    callback(null, "<!DOCTYPE html>" + markup);
};
