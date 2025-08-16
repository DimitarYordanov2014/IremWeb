import { useState, useEffect } from "react";
import {
  Award,
  Users,
  Calendar,
  Factory,
  Play,
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

export default function AboutPage() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [showVideo, setShowVideo] = useState(false);

  // Примерни изображения - заменете с вашите снимки
  const galleryImages = [
    {
      id: 1,
      src: "src/images/basaIrem5.png",
      alt: "Производствена линия ИРЕМ",
      title: "Автоматизирана производствена линия",
    },
    {
      id: 2,
      src: "src/images/basaIrem5.png",
      alt: "Склад за съхранение",
      title: "Модерен склад за зърнени култури",
    },
    {
      id: 3,
      src: "src/images/basaIrem5.png",
      alt: "Екип ИРЕМ",
      title: "Нашият професионален екип",
    },
    {
      id: 4,
      src: "src/images/basaIrem5.png",
      alt: "Качествени фуражи",
      title: "Високококачествени продукти",
    },
    {
      id: 5,
      src: "src/images/basaIrem5.png",
      alt: "Доставка",
      title: "Флот за бързи доставки",
    },
    {
      id: 6,
      src: "src/images/basaIrem5.png",
      alt: "Лаборатория",
      title: "Контрол на качеството",
    },
  ];

  // Modal Functions
  const openImageModal = (image) => {
    setSelectedImage(image);
    setShowVideo(false);
    document.body.style.overflow = "hidden"; // Prevent body scroll
  };

  const openVideoModal = () => {
    setShowVideo(true);
    setSelectedImage(null);
    document.body.style.overflow = "hidden"; // Prevent body scroll
  };

  const closeModal = () => {
    setSelectedImage(null);
    setShowVideo(false);
    document.body.style.overflow = "unset"; // Restore body scroll
  };

  const nextImage = () => {
    if (!selectedImage) return;

    const currentIndex = galleryImages.findIndex(
      (img) => img.id === selectedImage.id
    );
    const nextIndex = (currentIndex + 1) % galleryImages.length;
    setSelectedImage(galleryImages[nextIndex]);
  };

  const prevImage = () => {
    if (!selectedImage) return;

    const currentIndex = galleryImages.findIndex(
      (img) => img.id === selectedImage.id
    );
    const prevIndex =
      currentIndex === 0 ? galleryImages.length - 1 : currentIndex - 1;
    setSelectedImage(galleryImages[prevIndex]);
  };

  // Close modal on Escape key press
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    if (selectedImage || showVideo) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [selectedImage, showVideo]);

  // Close modal on clicking outside
  const handleModalClick = (event) => {
    if (event.target === event.currentTarget) {
      closeModal();
    }
  };

  return (
    <div className="bg-white">
      {/* Hero Section with Video */}
      <section className="relative bg-gradient-to-br from-primary-50 to-primary-100 py-20 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="mb-4">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                За <span className="text-primary-600">ИРЕМ</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Повече от 20 години опит в производството на висококачествени
                фуражи за всички видове животни. Лидер в България с модерни
                технологии и професионален екип.
              </p>
              <div className="flex items-center space-x-4">
                <div className="flex items-center text-primary-600">
                  <Calendar className="h-5 w-5 mr-2" />
                  <span className="font-semibold">Основана 2002</span>
                </div>
                <div className="flex items-center text-primary-600">
                  <Award className="h-5 w-5 mr-2" />
                  <span className="font-semibold">Пазарен лидер</span>
                </div>
              </div>
            </div>

            {/* Video Thumbnail */}
            <div
              className="relative aspect-video overflow-hidden rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
              onClick={openVideoModal}
            >
              {/* Фоново изображение */}
              <img
                src="src/images/baseIrem.jpg"
                alt="ИРЕМ видео презентация"
                className="absolute inset-0 h-full w-full object-cover"
              />

              {/* Полупрозрачен градиент за четимост */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

              {/* Съдържание */}
              <div className="relative z-10 flex h-full items-center justify-center mt-8">
                <div className="text-center">
                  <h3 className="text-white text-xl font-semibold mb-2">
                    Видео презентация на ИРЕМ ООД
                  </h3>
                  <div className="bg-primary-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-primary-700 transition-colors">
                    <Play className="h-12 w-8 text-white ml-1" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-primary-50 rounded-xl">
              <div className="text-3xl font-bold text-primary-600 mb-2">
                2002
              </div>
              <div className="text-gray-600">Година на основаване</div>
            </div>
            <div className="text-center p-6 bg-primary-50 rounded-xl">
              <div className="text-3xl font-bold text-primary-600 mb-2">
                20+
              </div>
              <div className="text-gray-600">Години опит</div>
            </div>
            <div className="text-center p-6 bg-primary-50 rounded-xl">
              <div className="text-3xl font-bold text-primary-600 mb-2">25</div>
              <div className="text-gray-600">Товарни автомобила</div>
            </div>
            <div className="text-center p-6 bg-primary-50 rounded-xl">
              <div className="text-3xl font-bold text-primary-600 mb-2">3</div>
              <div className="text-gray-600">Локации</div>
            </div>
          </div>
        </div>
      </section>
      {/* Story Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Нашата история
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              От малко семейно предприятие до водещ производител на фуражи в
              България
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-primary-600">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Основаване и началo
                </h3>
                <p className="text-gray-700">
                  ИРЕМ ООД е създадена през 2002 г. като специализирано
                  предприятие за производство на фуражи за всички видове
                  животни. От самото начало компанията се фокусира върху
                  качеството и иновациите.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-primary-600">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Растеж и развитие
                </h3>
                <p className="text-gray-700">
                  С годините се утвърди като един от лидерите на пазара на храна
                  за селскостопански животни. Заводът е оборудван с високо
                  технологично съвременно оборудване и машини.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-primary-600">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Днес и бъдещето
                </h3>
                <p className="text-gray-700">
                  Днес ИРЕМ е предпочитан партньор за работа от много компании в
                  бранша, с огромна база за съхранение на зърнени култури и
                  професионален екип от експерти.
                </p>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-primary-600 to-primary-700 p-8 rounded-2xl text-white">
            <h3 className="text-2xl font-bold mb-6">
              Качество и професионализъм
            </h3>
            <blockquote className="text-lg italic mb-6">
              "Качеството на продуктите е водещото в нашата работа. То се дължи
              на съвременното мислене, отговорността и професионализма на всеки
              един от нас."
            </blockquote>

            <div className="space-y-4">
              <div className="flex items-center">
                <Award className="h-6 w-6 mr-3 text-primary-200" />
                <span>Сертифицирано качество</span>
              </div>
              <div className="flex items-center">
                <Users className="h-6 w-6 mr-3 text-primary-200" />
                <span>Експертен екип</span>
              </div>
              <div className="flex items-center">
                <Factory className="h-6 w-6 mr-3 text-primary-200" />
                <span>Модерни технологии</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Gallery Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Нашите съоръжения
            </h2>
            <p className="text-xl text-gray-600">
              Разгледайте снимки от нашите модерни производствени линии и
              складове
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image) => (
              <div
                key={image.id}
                className="relative group cursor-pointer rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                onClick={() => openImageModal(image)}
              >
                {/* Real image or placeholder */}
                <img
                  src={image.src}
                  alt={image.alt}
                  className="aspect-video w-full object-cover"
                  onError={(e) => {
                    // Fallback to placeholder if image doesn't load
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "flex";
                  }}
                />

                {/* Placeholder fallback */}
                <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 items-center justify-center hidden">
                  <div className="text-center text-gray-500">
                    <Factory className="h-12 w-12 mx-auto mb-2" />
                    <p className="text-sm">{image.title}</p>
                  </div>
                </div>

                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white bg-opacity-90 px-4 py-2 rounded-lg">
                      <p className="text-gray-900 font-medium text-sm">
                        {image.title}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={handleModalClick}
        >
          <div className="relative max-w-4xl w-full">
            <button
              onClick={closeModal}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 z-10 transition-colors"
              aria-label="Затвори модал"
            >
              <X className="h-8 w-8" />
            </button>

            <div className="bg-white rounded-lg overflow-hidden">
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full aspect-video object-cover"
                onError={(e) => {
                  // Fallback to placeholder if image doesn't load
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "flex";
                }}
              />

              {/* Placeholder fallback */}
              <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 items-center justify-center hidden">
                <div className="text-center text-gray-500">
                  <Factory className="h-16 w-16 mx-auto mb-4" />
                  <p className="text-lg">{selectedImage.title}</p>
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  {selectedImage.title}
                </h3>
                <p className="text-gray-600 text-sm mt-1">
                  {selectedImage.alt}
                </p>
              </div>
            </div>

            {/* Navigation */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all"
              aria-label="Предишна снимка"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all"
              aria-label="Следваща снимка"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      )}
      {/* Video Modal */}
      {showVideo && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={handleModalClick}
        >
          <div className="relative w-[66vw] h-[66vh] max-w-none bg-white rounded-lg shadow">
            <button
              onClick={closeModal}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 z-10 transition-colors"
              aria-label="Затвори видео"
            >
              <X className="h-8 w-8" />
            </button>

            <div className="bg-black rounded-lg overflow-hidden">
              <div className="aspect-video bg-gray-900 flex items-center justify-center">
                {/* Example YouTube embed - replace VIDEO_ID with actual video ID */}

                <iframe
                  className=" h-full"
                  src="https://www.youtube.com/embed/OehkxLLr9e0?autoplay=1"
                  title="ИРЕМ видео презентация"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
