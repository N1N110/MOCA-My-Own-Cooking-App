/** The Recipes page as it was last left, filters included, so "back to Recipes" returns to the same view. */
let address = "/recipes";
export const rememberLibrary = (to: string) => {
  address = to;
};
export const lastLibrary = () => address;
