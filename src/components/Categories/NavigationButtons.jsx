import styles from "./Categories.module.scss";

function NavigationButtons({ viewAll, onViewAll, onBack, children }) {
  return (
    <div className={styles.actions}>
      {!viewAll && (
        <button className={styles.viewAllBtn} onClick={onViewAll}>
          View all Categories
        </button>
      )}

      {viewAll && (
        <button className={styles.backBtn} onClick={onBack}>
          Back to pagination
        </button>
      )}

      <div className={styles.paginationWrapper}>{children}</div>
    </div>
  );
}

export default NavigationButtons;
