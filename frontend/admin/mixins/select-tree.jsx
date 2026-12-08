const { Fragment } = require("react");

function SelectTree({ items, level = 1 }) {
  const prefix = "--".repeat(level);
  return items.map(item => (
    <Fragment key={item.id}>
      <option value={item.id}>{prefix} {item.title}</option>
      {item.children?.length > 0 && <SelectTree items={item.children} level={level + 1} />}
    </Fragment>
  ));
}

module.exports = SelectTree;
