import { ProductsPage } from "../../pages/ProductsPage";
import { products } from "../../mocks/products";

export default {
  title: "RealWorld/Pages/ProductsPage",
  component: ProductsPage,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
};

export const Default = { args: { products } };


