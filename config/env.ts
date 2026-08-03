import dotenv from 'dotenv';

dotenv.config();

export const ENV = {
  baseUrl: process.env.BASE_URL!,
  petStoreUrl: process.env.PETSTORE_URL!,
  searchProduct: process.env.SEARCH_PRODUCT!,
  categoryName: process.env.CATEGORY_NAME!
};