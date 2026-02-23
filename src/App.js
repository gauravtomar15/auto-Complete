import { useEffect, useState } from "react";
import "./styles.css";

export default function App() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const fetchData = async () => {
    const data = await fetch("https://dummyjson.com/recipes/search?q=" + input);
    const json = await data.json();
    setResults(json?.recipes);
    console.log(json?.recipes);
  };
  useEffect(() => {
    const timer = setTimeout(fetchData, 1000);
    return () => {
      clearTimeout(timer);
    };
  }, [input]);

  return (
    <div className="App">
      <div>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onFocus={() => setShowResults(true)}
          onBlur={() => setShowResults(false)}
        />
        {showResults && (
          <div class="result-container">
            {results.map((r) => (
              <span key={r.id} class="results">
                {r.name}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
