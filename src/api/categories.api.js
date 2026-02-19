import categories from "../data/categories.json";
import meta from "../data/meta.json";

export function fetchCategories({ page, search, filter, viewAll }) {
  return new Promise((resolve) => {
    setTimeout(() => {
      let result = [...categories];

      if (search) {
        result = result.filter((item) =>
          item.title.toLowerCase().includes(search.toLowerCase())
        );
      }

      if (filter !== "all") {
        result = result.filter((item) => item.type === filter);
      }

      if (viewAll) {
        resolve({ data: result, totalPages: 1 });
        return;
      }

      const totalPages = Math.ceil(result.length / meta.perPage);

      const start = (page - 1) * meta.perPage;
      const end = start + meta.perPage;

      resolve({
        data: result.slice(start, end),
        totalPages,
      });
    }, 400);
  });
}
