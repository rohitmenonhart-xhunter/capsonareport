export function LineChart() {
  const data = [
    { year: '2025', value: 20 },
    { year: '2026', value: 28 },
    { year: '2027', value: 35 },
    { year: '2028', value: 41 },
    { year: '2029', value: 45 },
    { year: '2030', value: 49 },
  ];

  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));

  return (
    <div className="w-full">
      <div className="relative h-32">
        <svg className="w-full h-full" viewBox="0 0 300 120" preserveAspectRatio="none">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#000000" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </linearGradient>
          </defs>

          {[0, 1, 2, 3, 4].map((i) => (
            <line
              key={i}
              x1="0"
              y1={i * 30}
              x2="300"
              y2={i * 30}
              stroke="#e5e7eb"
              strokeWidth="0.5"
            />
          ))}

          <polyline
            fill="url(#lineGradient)"
            stroke="none"
            points={data
              .map((d, i) => {
                const x = (i / (data.length - 1)) * 300;
                const y = 120 - ((d.value - minValue) / (maxValue - minValue)) * 100;
                return `${x},${y}`;
              })
              .join(' ') + ' 300,120 0,120'}
          />

          <polyline
            fill="none"
            stroke="#000000"
            strokeWidth="2"
            points={data
              .map((d, i) => {
                const x = (i / (data.length - 1)) * 300;
                const y = 120 - ((d.value - minValue) / (maxValue - minValue)) * 100;
                return `${x},${y}`;
              })
              .join(' ')}
          />

          {data.map((d, i) => {
            const x = (i / (data.length - 1)) * 300;
            const y = 120 - ((d.value - minValue) / (maxValue - minValue)) * 100;
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="3"
                fill="#000000"
              />
            );
          })}
        </svg>
      </div>

      <div className="flex justify-between text-xs text-gray-500 mt-2">
        {data.map((d, i) => (
          <div key={i} className="text-center">
            <div className="text-gray-400">{d.year}</div>
            <div className="font-medium text-black">₹{(d.value * 0.084).toFixed(1)}L Cr</div>
          </div>
        ))}
      </div>
    </div>
  );
}
