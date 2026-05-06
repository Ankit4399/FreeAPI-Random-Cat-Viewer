
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [cats , setCats] = useState(null);
  const [loading , setLoading] = useState(false);
  const [errors, setErrors] = useState(null);

const fetchCat = async (signal = null) => {
    try {
      setLoading(true);
      setErrors(null);

      const res = await fetch(
        "https://api.freeapi.app/api/v1/public/cats/cat/random",
        signal ? { signal } : {}
      );

      const data = await res.json();
      setCats(data.data);
    } catch (err) {
      if (err.name === "AbortError") {
        return;
      }
      setErrors("Failed to fetch cat 😿");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    fetchCat(controller.signal);

    return () => controller.abort();
  }, []);


  return (
     <div className="app">
      <div className="card">
        {loading ? (
          <p className="loading">Loading...</p>
        ) : errors ? (
          <p>{errors}</p>
        ) : (
          cats && (
            <>
              <img src={cats.image} alt={cats.name} />

              <div className="content">
                <h2>{cats.name}</h2>
                <p><b>Origin:</b> {cats.origin}</p>
                <p><b>Life Span:</b> {cats.life_span} years</p>
                <p><b>Temperament:</b> {cats.temperament}</p>
                <p className="desc">{cats.description}</p>
              </div>
            </>
          )
        )}

        <button onClick={() => fetchCat()}>
          🐾 Get New Cat
        </button>
      </div>
    </div>
  )
}

export default App
