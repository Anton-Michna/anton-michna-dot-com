import { Background } from "./components/Background";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Binder } from "./components/Binder";
import { Contact } from "./components/Contact";

function App() {
  return (
    <div className="page">
      <Background />
      <Nav />
      <main>
        <Hero />
        <Binder />
        <Contact />
      </main>
    </div>
  );
}

export default App;
