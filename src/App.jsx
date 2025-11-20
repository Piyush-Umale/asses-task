import { useState, useEffect } from "react";
import './App.css';

const App = () => {

  const [data, setData] = useState([]); 



  useEffect(() => {

      const displayData = async () => {
    try {
      const api = "https://fakestoreapi.com/products";

      const response = await fetch(api);
      const data = await response.json();

      console.log(data);

      if (response.ok) {
        setData(data); 
      }

    } catch (error) {
      console.log(error);
    }
  };
    displayData();
  }, []);

 
   const deleteData = async(id)=>{

    try {
      const api = `https://fakestoreapi.com/products/${id}`;

      const option = {

        method : "DELETE"
      }

      const response = await fetch(api,option);

      if(response.ok){
        setData(data.filter(e=> e.id !== id));
      }
    } catch (error) {
      
    }
  }




  return (
    <div className="page-div">
      <h1 className="heading">shop</h1>

      <div className="products">
        {data.map((data) => ( 
          <div className="card" key={data.id}>
            <img src={data.image} alt={data.title} className="product-img" />

            <div className="content">
              <h3 className="title">{data.title}</h3>
              <p className="price">Rs. {data.price}</p>
              <p className="category">{data.category}</p>
              <p className="description">{data.description}</p>

              <br /><br />

              <button className="btn btn-danger" onClick={()=>deleteData(data.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
