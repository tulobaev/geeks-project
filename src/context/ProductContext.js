import axios from "axios";
import React, { createContext, useContext, useState, useEffect } from "react";

const productContext = createContext();
export const useProduct = () => useContext(productContext);

const ProductContext = ({ children }) => {
  const API = "https://pokeapi.co/api/v2/pokemon/";
  const [product, setProduct] = useState([]);
  const [data, setData] = useState([]);

  async function readProduct() {
    const { data } = await axios.get(API);
    setProduct(data.results);
  }

  async function getByPockemon() {
    if (!product.length) return;

    const responses = await Promise.all(
      product.map((item) => axios.get(item.url))
    );
    const pokemons = responses.map((res) => res.data);
    setData(pokemons);
  }

  useEffect(() => {
    getByPockemon();
  }, [product]);

  const values = {
    product,
    readProduct,
    getByPockemon,
    data,
  };

  return (
    <productContext.Provider value={values}>{children}</productContext.Provider>
  );
};

export default ProductContext;
