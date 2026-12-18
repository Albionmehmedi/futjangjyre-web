import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Link } from "react-router-dom";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import About from "./pages/About";
import "./index.css";
import Nav from "./assets/header";
import Footer from "./assets/footer";
import Nomad from "./pages/Nomad";
import Promaj from "./pages/Promaj";
import Zanat from "./pages/Zanat";
import { LanguageProvider } from "./context/LanguageContext";
import Articles from "./pages/Articles";
import Article from "./pages/Article";

function App() {
  return (
    <Router>
       <LanguageProvider>

                <Nav />

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/projects" element={<Projects />} />

                    <Route path="/projects/nomad" element={<Nomad />} />
                    <Route path="/projects/promaja" element={<Promaj />} />
                    <Route path="/projects/zanat" element={<Zanat />} />

                    <Route path="/articles" element={<Articles />} />
                    <Route path="/articles/:slug" element={<Article />} />
                </Routes>

                <Footer />

            </LanguageProvider>
    </Router>
  );
}

export default App;
