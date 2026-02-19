import styles from "./CategoryCard.module.scss";
function CategoryCard({ title, icon, color }) {
  return (
    <div className={styles.card} style={{ backgroundColor: color }}>
      <span className={styles.icon}>{icon}</span>
      <h3 className={styles.title}>{title}</h3>
    </div>
  );
}

export default CategoryCard;
