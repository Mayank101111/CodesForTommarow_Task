import { useEffect, useState } from 'react';
import ProductContext from './ProductContext';
import Maincontainer from './Maincontainer';

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function CallApi(url) {
      const api = await fetch(url);
      const response = await api.json();
      setData(response);
    }

    CallApi("https://jsonplaceholder.typicode.com/posts");


    const timer = setTimeout(() => {
      setLoading(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="App">
      {loading ? (
        <h2 style={{ textAlign: "center", marginTop: "40px" }}>Loading...</h2>
      ) : (
        <ProductContext.Provider value={{ data, setData }}>
          <Maincontainer />
        </ProductContext.Provider>
      )}
    </div>
  );
}

export default App;
