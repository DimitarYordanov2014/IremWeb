import { BarChart3, Activity, Zap } from "lucide-react";

export default function ProductTable({ analytics = [] }) {
  if (!analytics || analytics.length === 0) {
    return null;
  }

  // Създаваме примерни данни за микроелементи (можете да ги добавите в products.js по-късно)
  const microElements = [
    { key: "Манган (манганов оксид)(3b502)", value: 65.0, unit: "мг/кг" },
    { key: "Цинк (цинков оксид)(3b603)", value: 60.0, unit: "мг/кг" },
    {
      key: "Мед (меден сулфат пентахидрат)(3b405)",
      value: 14.0,
      unit: "мг/кг",
    },
    { key: "Йод (калиев йодат)(3b203)", value: 0.9, unit: "мг/кг" },
    { key: "Селен (натриев селенит)(3b802)", value: 0.2, unit: "мг/кг" },
    { key: "Кобалт (кобалтов карбонат)(3b304)", value: 0.15, unit: "мг/кг" },
  ];

  const vitamins = [
    {
      key: "Е 672 Витамин А (ретинил ацетат)(3a672a)",
      value: 4500,
      unit: "ме/кг",
    },
    {
      key: "Е 671 Витамин D3 (холекалциферол)(3a671)",
      value: 1500,
      unit: "ме/кг",
    },
  ];

  const TableComponent = ({ title, icon: Icon, data, unitHeader }) => (
    <div className="mb-8">
      <div className="flex items-center mb-4">
        <Icon className="h-5 w-5 text-gray-700 mr-2" />
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>
      <div className="bg-white border border-gray-300 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b-2 border-gray-300">
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700"></th>
              <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">
                {unitHeader}
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr
                key={index}
                className={`border-b border-gray-200 ${
                  index % 2 === 0 ? "bg-white" : "bg-gray-50"
                }`}
              >
                <td className="px-4 py-3 text-sm text-gray-900">{row.key}</td>
                <td className="px-4 py-3 text-sm text-gray-900 text-right font-semibold">
                  {row.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div>
      {/* Аналитичен състав */}
      <TableComponent
        title="Аналитичен(Хранителен) състав:"
        icon={BarChart3}
        data={analytics}
        unitHeader="%"
      />

      {/* Съединения на микроелементи */}
      <TableComponent
        title="Съединения на микроелементи:"
        icon={Activity}
        data={microElements}
        unitHeader="мг/кг"
      />

      {/* Витамини и провитамини */}
      <TableComponent
        title="Витамини и провитамини:"
        icon={Zap}
        data={vitamins}
        unitHeader="ме/кг"
      />
    </div>
  );
}
