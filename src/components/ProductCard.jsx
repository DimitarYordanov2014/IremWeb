import { Link } from "react-router-dom";
import { ArrowRight, BarChart3 } from "lucide-react";

export default function ProductCard({ product }) {
  // Определяме иконката според категорията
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

  // Определяме етапа от името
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

  // Вземаме първите 3 най-важни показателя за preview
  const previewAnalytics = product.analytics
    ? product.analytics.slice(0, 3)
    : [];

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      {/* Header със категория */}
      <div className="bg-primary-50 px-4 py-3 border-b">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-primary-700">
            {getCategoryIcon(product.category)} {product.category}
          </span>
        </div>
      </div>

      {/* Съдържание */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {product.name}
        </h3>

        {/* Описание с ограничена дължина */}
        <div
          className="text-gray-600 text-sm mb-4"
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            lineHeight: "1.4em",
            maxHeight: "2.8em",
          }}
        >
          {product.description}
        </div>

        {/* Кратък анализ */}
        {previewAnalytics.length > 0 && (
          <div className="mb-4">
            <div className="flex items-center mb-2">
              <BarChart3 className="w-4 h-4 text-primary-600 mr-1" />
              <span className="text-xs font-medium text-gray-700">
                Ключови показатели:
              </span>
            </div>
            <div className="grid grid-cols-1 gap-1">
              {previewAnalytics.map((item, index) => (
                <div key={index} className="flex justify-between text-xs">
                  <span className="text-gray-600">{item.key}</span>
                  <span className="font-medium text-gray-900">
                    {item.value}
                    {item.unit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <Link
          to={`/products/${product.category.toLowerCase()}/${product.slug}`}
          className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium text-sm group w-full justify-center bg-primary-50 hover:bg-primary-100 py-2 px-4 rounded-lg transition-colors"
        >
          Пълен анализ
          <ArrowRight
            size={16}
            className="ml-1 group-hover:translate-x-1 transition-transform"
          />
        </Link>
      </div>
    </div>
  );
}
