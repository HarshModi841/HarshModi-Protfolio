import Home from "./pages/Home";
import Footer from "./components/Footer/Footer";
import NotFound from "./components/NotFound/NotFound";

function App() {
  const isHomePage =
    window.location.pathname === "/" ||
    window.location.pathname === "";

  return (
    <div className="App">
      {isHomePage ? (
        <>
          <Home />
          <Footer />
        </>
      ) : (
        <NotFound />
      )}
    </div>
  );
}

export default App;