// App.jsx
import { useState } from "react";
import "./App.css";

export default function App() {
  const [tab, setTab] = useState("weather");
  const [selectedPlace, setSelectedPlace] = useState("");

  return (
    <div className="app">
      <header className="header">
        <h1>API Explorer</h1>
        <nav>
          <button onClick={() => setTab("weather")}>Weather</button>
          <button onClick={() => setTab("population")}>Population</button>
          <button onClick={() => setTab("education")}>Institutes</button>
          <button onClick={() => setTab("water")}>Water</button>
          <button onClick={() => setTab("recipe")}>Recipe</button>
        </nav>
      </header>

      <main className="content">
        {tab === "weather" && <Weather onSelectPlace={(p) => { setSelectedPlace(p); setTab("water"); }} />}
        {tab === "population" && <Population />}
        {tab === "education" && <Education />}
        {tab === "water" && <Water place={selectedPlace} />}
        {tab === "recipe" && <Recipe />}
      </main>
    </div>
  );
}

function Weather({ onSelectPlace }) {
  const [place, setPlace] = useState("");
  const [temp, setTemp] = useState(null);

  const search = async () => {
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=17.385&longitude=78.4867&current_weather=true`
    );
    const data = await res.json();
    setTemp(data.current_weather.temperature);
  };

  return (
    <section className="card">
      <h2>🌤 Weather</h2>
      <input placeholder="Enter place" value={place} onChange={e => setPlace(e.target.value)} />
      <button onClick={search}>Search</button>
      {temp && (
        <p className="clickable" onClick={() => onSelectPlace(place)}>
          Temperature: {temp} °C (click to view water resources)
        </p>
      )}
    </section>
  );
}

function Population() {
  const [country, setCountry] = useState("");
  const [population, setPopulation] = useState("");
  const [error, setError] = useState("");

  const search = async () => {
    if (!country.trim()) return;
    try {
      setError("");
      setPopulation("");

      const res = await fetch(
        `https://restcountries.com/v3.1/name/${encodeURIComponent(country)}?fullText=true`
      );
      const data = await res.json();

      if (!Array.isArray(data)) {
        setError("Country not found");
        return;
      }

      setPopulation(data[0].population);
    } catch (e) {
      setError("API error");
    }
  };

  return (
    <section className="card">
      <h2>👥 Population</h2>
      <input
        placeholder="Enter country name (e.g. India)"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
      />
      <button onClick={search}>Search</button>

      {population && (
        <p><b>Population:</b> {Number(population).toLocaleString()}</p>
      )}

      {error && <p style={{ color: "salmon" }}>{error}</p>}
    </section>
  );
}



function Education() {
  const [country, setCountry] = useState("");
  const [list, setList] = useState([]);

  const search = async () => {
    const res = await fetch(`http://universities.hipolabs.com/search?country=${country}`);
    const data = await res.json();
    setList(data.slice(0, 5));
  };

  return (
    <section className="card">
      <h2>🎓 Educational Institutes</h2>
      <input placeholder="Enter country" value={country} onChange={e => setCountry(e.target.value)} />
      <button onClick={search}>Search</button>
      <ul>
        {list.map((u, i) => (
          <li key={i}>{u.name}</li>
        ))}
      </ul>
    </section>
  );
}

function Water() {
  const [place, setPlace] = useState("");
  const [data, setData] = useState(null);

  const search = () => {
    if (!place.trim()) return;

    // Mock water resources data (API-like)
    const resources = {
      india: {
        rivers: "Ganga, Yamuna, Godavari, Krishna",
        dams: "Bhakra Nangal, Hirakud, Nagarjuna Sagar",
        rainfall: "Monsoon dependent",
      },
      telangana: {
        rivers: "Godavari, Krishna",
        dams: "Nagarjuna Sagar, Sriram Sagar",
        rainfall: "Moderate Monsoon",
      },
      usa: {
        rivers: "Mississippi, Colorado",
        dams: "Hoover Dam",
        rainfall: "Region dependent",
      },
    };

    const key = place.toLowerCase();
    setData(resources[key] || null);
  };

  return (
    <section className="card">
      <h2>💧 Water Resources</h2>

      <input
        placeholder="Enter place or country"
        value={place}
        onChange={(e) => setPlace(e.target.value)}
      />
      <button onClick={search}>Search</button>

      {data ? (
        <ul>
          <li><b>Major Rivers:</b> {data.rivers}</li>
          <li><b>Dams / Reservoirs:</b> {data.dams}</li>
          <li><b>Rainfall:</b> {data.rainfall}</li>
        </ul>
      ) : (
        place && <p>No water resource data available</p>
      )}
    </section>
  );
}



function Recipe() {
  const [query, setQuery] = useState("");
  const [meals, setMeals] = useState([]);

  const search = async () => {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const data = await res.json();
    setMeals(data.meals || []);
  };

  return (
    <section className="card">
      <h2>🍲 Recipes</h2>
      <input placeholder="Enter recipe name" value={query} onChange={e => setQuery(e.target.value)} />
      <button onClick={search}>Search</button>
      <div className="grid">
        {meals.map(m => (
          <div key={m.idMeal} className="recipe">
            <img src={m.strMealThumb} alt="" />
            <p>{m.strMeal}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

