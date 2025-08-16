import { useState, useMemo } from "react";
import { Search, Filter } from "lucide-react";
import ProductCard from "../../components/ProductCard";
import { productsData, getAllCategories } from "../../data/products";

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStage, setSelectedStage] = useState("all");

  const categories = getAllCategories();
  const stages = ["starter", "grower", "finisher", "dairy", "layer"];

  // Филтриране на продуктите
  const filteredProducts = useMemo(() => {
    return productsData.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;

      const matchesStage =
        selectedStage === "all" ||
        (product.stage && product.stage === selectedStage) ||
        (selectedStage === "starter" && product.name.includes("стартер")) ||
        (selectedStage === "grower" &&
          (product.name.includes("подрастване") ||
            product.name.includes("гроуер"))) ||
        (selectedStage === "finisher" &&
          (product.name.includes("угояване") ||
            product.name.includes("финишер"))) ||
        (selectedStage === "dairy" && product.name.includes("дойни")) ||
        (selectedStage === "layer" && product.name.includes("носачки"));

      return matchesSearch && matchesCategory && matchesStage;
    });
  }, [searchTerm, selectedCategory, selectedStage]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 
         text-center"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2 ">
            Продуктов каталог
          </h1>
          <p className="text-gray-600">
            Открийте широката ни гама от висококачествени фуражи за всички
            видове животни
          </p>
        </div>
      </div>

      {/* Филтри */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 ">
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center mb-4">
            <Filter className="h-5 w-5 text-gray-400 mr-2" />
            <h2 className="text-lg font-medium text-gray-900">Филтри</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Търсене */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Търсене..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-10 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>

            {/* Категория */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full h-10 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="all">Всички категории</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            {/* Етап */}
            <select
              value={selectedStage}
              onChange={(e) => setSelectedStage(e.target.value)}
              className="w-full h-10 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="all">Всички етапи</option>
              <option value="starter">Starter</option>
              <option value="grower">Grower</option>
              <option value="finisher">Finisher</option>
              <option value="dairy">Dairy</option>
              <option value="layer">Layer</option>
            </select>
          </div>
        </div>
        {/* Резултати */}
        <div className="mb-4">
          <p className="text-gray-600">
            Показани {filteredProducts.length} от {productsData.length} продукта
          </p>
        </div>

        {/* Продукти */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              Не са намерени продукти с тези критерии
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("all");
                setSelectedStage("all");
              }}
              className="mt-4 text-primary-600 hover:text-primary-700 font-medium"
            >
              Изчисти филтрите
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
