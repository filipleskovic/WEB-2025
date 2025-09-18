export const CategoryType = {
  0: "EVERYTHING",
  1: "UNKNOWN",
  2: "FOOD",
  3: "DRINK",
  4: "DETERGENTS",
  5: "ALCOHOL",
  6: "CLOTHES",
};

// Parser funkcija koja vraća string kategorije po ID-u
export function parseCategory(categoryId) {
  return CategoryType[categoryId] || "UNKNOWN";
}
