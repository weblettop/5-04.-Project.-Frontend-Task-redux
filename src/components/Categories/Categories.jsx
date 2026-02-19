import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setPage,
  setSearch,
  setFilter,
  setViewAll,
  resetState,
} from "../../features/categories/categoriesSlice";

import { loadCategories } from "../../features/categories/categoriesThunks";

import Filters from "./Filters";
import Pagination from "./Pagination";
import NavigationButtons from "./NavigationButtons";
import CategoryCard from "./CategoryCard";
import styles from "./Categories.module.scss";

function Categories() {
  const dispatch = useDispatch();

  const { data, page, totalPages, search, filter, viewAll, loading } =
    useSelector((state) => state.categories);

  useEffect(() => {
    dispatch(loadCategories({ page, search, filter, viewAll }));
  }, [dispatch, page, search, filter, viewAll]);

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Largest Collection of Brandable Names</h2>
      <p className={styles.subtitle}>
        Explore themed brand name collections created by our experts
      </p>
      <Filters
        search={search}
        filter={filter}
        onSearch={(v) => dispatch(setSearch(v))}
        onFilter={(v) => dispatch(setFilter(v))}
      />

      <div className={styles.gridWrapper}>
        {loading && <div className={styles.loader}>Loading...</div>}

        <div className={styles.grid}>
          {data.map((item) => (
            <CategoryCard key={item.id} {...item} />
          ))}
        </div>
      </div>

      <NavigationButtons
        viewAll={viewAll}
        onViewAll={() => dispatch(setViewAll(true))}
        onBack={() => dispatch(resetState())}
      >
        {!viewAll && (
          <Pagination
            page={page}
            totalPages={totalPages}
            onChange={(p) => dispatch(setPage(p))}
          />
        )}
      </NavigationButtons>
    </section>
  );
}

export default Categories;
