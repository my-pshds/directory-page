
import "./CategoryNavItem.css";

export default function CategoryNavItem(props) {
  const { title, category, filter, setFilter } = props;
  const isActive = filter === category;

  return (
    <button
      type="button"
      onClick={() => setFilter(category)}
      className={`nav__item nu-u-text--secondary-alt nu-c-fs-normal nu-u-py-5 nu-u-px-0 nu-u-me-8 nav__item--filter ${isActive ? "is-active" : ""}`}
      dangerouslySetInnerHTML={{ __html: title }}
    />
  );
}
