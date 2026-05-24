import "./App.css";
import TranslateCard from "./Components/TranslateCard";

function App() {
  return (
    <div className="app">
      <div className="overlay"></div>

      <header className="hero">
        <h1>
          Translate <span>App</span>
        </h1>
      </header>

      <section className="preview-section">
        <div className="desktop-preview">
          <TranslateCard />
        </div>
      </section>
    </div>
  );
}

export default App;
