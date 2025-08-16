import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, Package, Info, FileText } from "lucide-react";
import ProductTable from "../../components/ProductTable";
import { getProductBySlug } from "../../data/products";

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Птици":
        return "🐔";
      case "Преживни":
        return "🐄";
      case "Свине":
        return "🐷";
      case "Зайци":
        return "🐰";
      case "Коне":
        return "🐴";
      default:
        return "🌾";
    }
  };

  const getStage = (name) => {
    if (name.includes("стартер")) return "Starter";
    if (name.includes("угояване") || name.includes("финишер"))
      return "Finisher";
    if (name.includes("подрастване") || name.includes("гроуер"))
      return "Grower";
    if (name.includes("носачки")) return "Layer";
    if (name.includes("дойни")) return "Dairy";
    return null;
  };

  const stage = getStage(product.name);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-4">
            <Link to="/" className="hover:text-primary-600">
              Начало
            </Link>
            <span>/</span>
            <Link to="/products" className="hover:text-primary-600">
              Продукти
            </Link>
            <span>/</span>
            <span className="text-gray-900">{product.name}</span>
          </nav>

          <Link
            to="/products"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Обратно към продуктите
          </Link>
        </div>
      </div>

      {/* Главно съдържание */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          {/* Header на продукта */}
          <div className="bg-primary-50 px-6 py-8 border-b">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center mb-2">
                  <span className="text-lg mr-2">
                    {getCategoryIcon(product.category)}
                  </span>
                  <span className="text-sm font-medium text-primary-700">
                    {product.category}
                  </span>
                </div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2 ">
                  {product.name}
                </h1>
              </div>
              <Package className="h-12 w-12 text-primary-400" />
            </div>
          </div>

          {/* Съдържание */}
          <div className="p-6">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Лява колона */}
              <div className="space-y-6">
                {/* Описание */}
                <div>
                  <div className="flex items-center mb-3">
                    <Info className="h-5 w-5 text-primary-600 mr-2" />
                    <h2 className="text-xl font-semibold text-gray-900">
                      Описание
                    </h2>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Указания за употреба */}
                <div>
                  <div className="flex items-center mb-3">
                    <FileText className="h-5 w-5 text-primary-600 mr-2" />
                    <h2 className="text-xl font-semibold text-gray-900">
                      Указания за употреба
                    </h2>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    {product.instructions}
                  </p>
                </div>

                {/* Компонентен състав */}
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    Компонентен състав
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    {product.components}
                  </p>
                </div>
              </div>

              {/* Дясна колона - Аналитичен състав */}
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Аналитичен състав
                </h2>
                <ProductTable analytics={product.analytics} />
              </div>
            </div>
          </div>
        </div>

        {/* CTA секция */}
        <div className="mt-8 bg-primary-50 rounded-lg p-6 text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Заинтересовани сте от този продукт?
          </h3>
          <p className="text-gray-600 mb-4">
            Свържете се с нас за повече информация или поръчка
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
            >
              Свържете се с нас
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center px-6 py-3 border border-primary-600 text-primary-600 font-medium rounded-lg hover:bg-primary-50 transition-colors"
            >
              Разгледай други продукти
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
