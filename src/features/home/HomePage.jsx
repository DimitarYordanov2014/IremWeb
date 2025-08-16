import { Link } from "react-router-dom";
import { ArrowRight, Users, Truck, Award, Clock } from "lucide-react";
import ProductCard from "../../components/ProductCard";
import { productsData, getAllCategories } from "../../data/products";

export default function HomePage() {
  // Вземаме по един продукт от всяка категория за показване
  const featuredProducts = getAllCategories()
    .map((category) =>
      productsData.find((product) => product.category === category)
    )
    .filter(Boolean)
    .slice(0, 3);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-primary-100 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Фуражи <span className="text-primary-600">ИРЕМ</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Специализирано предприятие за производство на пълноценни фуражи за
              всички видове животни от 2002 година
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center"></div>
          </div>
        </div>
      </section>

      {/* Услуги Section */}
      <section
        style={{ backgroundColor: "#234465" }}
        className="py-16 text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Нашите услуги
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Предлагаме пълен спектър от услуги за вашите нужди
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">
                Индивидуални рецепти
              </h3>
              <p className="text-gray-300">
                Разработваме специализирани рецепти според потребностите на
                вашите животни
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">
                Персонални консултации
              </h3>
              <p className="text-gray-300">
                Професионални съвети от експерти по хранене на животни
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">
                Програми за изхранване
              </h3>
              <p className="text-gray-300">
                Комплексни програми за съхранение и изработка на храна
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Популярни продукти */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Популярни продукти
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Открийте най-търсените продукти от нашата гама
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/products"
              className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
            >
              Виж всички продукти
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Предимства */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Защо да изберете ИРЕМ?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <Clock className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Над 20 години опит</h3>
              <p className="text-gray-600">
                Утвърдени лидери на пазара от 2002 година
              </p>
            </div>

            <div className="text-center">
              <Award className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                Гарантирано качество
              </h3>
              <p className="text-gray-600">
                Автоматизирани линии за постоянно качество
              </p>
            </div>

            <div className="text-center">
              <Truck className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Бързи доставки</h3>
              <p className="text-gray-600">
                Флот от 25 автомобила за навременни доставки
              </p>
            </div>

            <div className="text-center">
              <Users className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Професионален екип</h3>
              <p className="text-gray-600">
                Компетентен персонал винаги готов да помогне
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
