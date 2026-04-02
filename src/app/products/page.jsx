import { auth } from "@/auth";
import { getAllProductService } from "@/service/product.service";
import React from "react";
import ProductCardComponent from "../components/ProductComponent";

export default async function page() {
  const products = await getAllProductService();
//   console.log("products in page : ", products);

  return (
    <div className="m-auto flex gap-10">
      {/* {products.payload?.map((product) => (
        <ProductCardComponent key={product.productId} products={product} />
      ))} */}
        <ProductCardComponent />
    </div>
  );
}
