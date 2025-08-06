export type Category = {
  strCategory: string;
  strCategoryThumb: string;
};

export type CategoriesProps = {
  categories: Category[];
  activeCategory: string;
  handleChangeCategory: (category: string) => void;
};
