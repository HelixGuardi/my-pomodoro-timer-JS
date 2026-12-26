import "./App.css";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ModeBar from "./components/ModeBar.jsx";
import TimerRing from "./components/TimerRing.jsx";
import TimerControls from "./components/TimerControls.jsx"

function App() {
  return (
    <>
      <div className="App">
        <Header />
        <main>
          <ModeBar />
          <TimerRing />
          <TimerControls />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
