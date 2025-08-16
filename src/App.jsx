import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./features/home/HomePage";
import ProductsPage from "./features/products/ProductsPage";
import ProductDetailPage from "./features/products/ProductDetailPage";
import AboutPage from "./features/about/AboutPage";

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route
              path="/products/:category/:slug"
              element={<ProductDetailPage />}
            />
            <Route path="/about" element={<AboutPage />} />
            <Route
              path="/contact"
              element={
                <div className="p-8 text-center">
                  Контакти - страницата ще бъде готова скоро
                </div>
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
