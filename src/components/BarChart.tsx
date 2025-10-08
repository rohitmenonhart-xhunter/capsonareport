export function BarChart() {
  const data = [
    { label: 'Intent Recognition', value: 96, max: 100 },
    { label: 'Daily Active Usage', value: 78, max: 100 },
    { label: 'Text Gen Speed', value: 400, max: 400 },
  ];

  return (
    <div className="space-y-4">
      {data.map((item, index) => (
        <div key={index}>
          <div className="flex justify-between text-xs text-gray-600 mb-1">
            <span>{item.label}</span>
            <span className="font-medium text-black">
              {item.value}{item.max === 100 ? '%' : item.max === 400 ? '% vs baseline' : ''}
            </span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div
              className="bg-black h-2 rounded-full transition-all duration-500"
              style={{ width: `${(item.value / item.max) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
