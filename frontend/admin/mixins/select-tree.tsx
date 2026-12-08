import type { Category } from "../../view-types";
import { Fragment } from "react";

type SelectTreeProps = {
  items: Category[];
  level?: number;
};

function SelectTree({ items, level = 1 }: SelectTreeProps) {
  const prefix = "--".repeat(level);
  return items.map(item => (
    <Fragment key={item.id}>
      <option value={item.id}>{prefix} {item.title}</option>
      {item.children && item.children.length > 0 && <SelectTree items={item.children} level={level + 1} />}
    </Fragment>
  ));
}

export default SelectTree;
