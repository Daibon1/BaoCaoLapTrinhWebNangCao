import type { Category } from "../../view-types";
type SubMenuProps = {
  items?: Category[];
  jobsPath: string;
};

function SubMenu({ items = [], jobsPath }: SubMenuProps) {
  return (
    <ul className="submenu">
      {items.map(item => (
        <li key={item.slug}>
          <a href={`${jobsPath}/${item.slug}`}>{item.title}</a>
          {item.children && item.children.length > 0 && <SubMenu items={item.children} jobsPath={jobsPath} />}
        </li>
      ))}
    </ul>
  );
}

export default SubMenu;
