import styles from "./Categories.module.scss";

function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className={styles.pagination}>
      <button
        className={styles.pageBtn}
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
      >
        ←
      </button>

      <span aria-current="page">
        {page} / {totalPages}
      </span>

      <button
        className={styles.pageBtn}
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
      >
        →
      </button>
    </div>
  );
}

export default Pagination;
