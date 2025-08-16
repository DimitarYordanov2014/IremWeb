import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#234465" }} className="text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Производствена база */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Производствена база</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 mt-1 text-primary-400" />
                <div>
                  <p>ул. „Христо Касапвелев" 1</p>
                  <p>Пазарджик 4400, България</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary-400" />
                <p>+359 882 332 899</p>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-primary-400" />
                <div>
                  <p>Пн-Пт: 08:00-17:00</p>
                  <p>Съб: 08:00-13:00</p>
                </div>
              </div>
            </div>
          </div>

          {/* Магазин Пловдив */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Магазин - Пловдив</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 mt-1 text-primary-400" />
                <div>
                  <p>Околовръстен път</p>
                  <p>Пловдив 4000, България</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary-400" />
                <p>+359 889 355 552</p>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-primary-400" />
                <p>Пн-Пт: 09:00-18:00</p>
              </div>
            </div>
          </div>

          {/* Контакти */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Контакти</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary-400" />
                <a
                  href="mailto:irem_ltd@mail.bg"
                  className="hover:text-primary-400"
                >
                  irem_ltd@mail.bg
                </a>
              </div>
              <div className="mt-6">
                <h4 className="font-semibold mb-2">ИРЕМ ООД</h4>
                <p className="text-sm text-gray-300">
                  Специализирано предприятие за производство на фуражи за всички
                  видове животни от 2002 г.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 ИРЕМ ООД. Всички права запазени.
          </p>
        </div>
      </div>
    </footer>
  );
}
