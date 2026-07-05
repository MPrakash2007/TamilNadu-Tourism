import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import Food from "./pages/Food";
import Culture from "./pages/Culture";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";

function App() {
  return (
    <Routes>

      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Destinations */}
      <Route path="/destinations" element={<Destinations />} />

      {/* Food */}
      <Route path="/food" element={<Food />} />

      {/* Culture */}
      <Route path="/culture" element={<Culture />} />

      {/* Gallery */}
      <Route path="/gallery" element={<Gallery />} />

      {/* Contact */}
      <Route path="/contact" element={<Contact />} />

    </Routes>
  );
}

export default App;