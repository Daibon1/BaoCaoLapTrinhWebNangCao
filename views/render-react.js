const path = require("node:path");
const { createElement } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { register } = require("esbuild-register/dist/node");

register({ jsx: "automatic" });

module.exports = (view, props, exportName) => {
    const components = require(path.join(__dirname, view + ".jsx"));
    const Component = exportName ? components[exportName] : components;
    return renderToStaticMarkup(createElement(Component, props));
};
