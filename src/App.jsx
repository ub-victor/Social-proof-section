import Header from "./components/Header";
import Ratings from "./components/Ratings";
import Testimonials from "./components/Testimonials";
import "./App.css";


function App() {
  return (
    <div className="container">
      <Header />
      <Ratings />
      <Testimonials />
    </div>
  );
}

export default App;
