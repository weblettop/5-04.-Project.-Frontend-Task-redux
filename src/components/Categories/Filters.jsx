import styles from "./Categories.module.scss";

const FILTERS = ["all", "tech", "finance", "short", "premium"];

function Filters({ search, filter, onSearch, onFilter }) {
  return (
    <div className={styles.filter}>
      <input
        className={styles.search}
        value={search}
        placeholder="Search..."
        onChange={(e) => onSearch(e.target.value)}
      />

      <div className={styles.filterWrap}>
        {FILTERS.map((item) => (
          <button
            key={item}
            className={`${styles.filterBtn} ${
              filter === item ? styles.active : ""
            }`}
            onClick={() => onFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Filters;
