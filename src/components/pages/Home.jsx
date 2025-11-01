import { useEffect } from "react";
import { useProduct } from "../../context/ProductContext";

const Home = () => {
  const { readProduct, data, getByPockemon } = useProduct();

  useEffect(() => {
    readProduct();
    getByPockemon();
  }, [readProduct, getByPockemon]);

  return (
    <div id="HomePage">
      <div className="container">
        <div className="content">
          {data?.map((item, index) => (
            <div key={index} className="cards">
              <div>
                <img src={item.sprites?.front_default} alt={item.name} />
                <p>{item.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
