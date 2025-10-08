export function DonutChart() {
  const data = [
    { label: 'Students & Researchers', value: 42, color: '#000000' },
    { label: 'Founders & Professionals', value: 31, color: '#4b5563' },
    { label: 'Content Creators & Writers', value: 27, color: '#9ca3af' },
  ];

  const total = data.reduce((sum, item) => sum + item.value, 0);
  let currentAngle = -90;

  const segments = data.map((item) => {
    const angle = (item.value / total) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    currentAngle = endAngle;

    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;

    const outerRadius = 45;
    const innerRadius = 28;
    const centerX = 50;
    const centerY = 50;

    const x1 = centerX + outerRadius * Math.cos(startRad);
    const y1 = centerY + outerRadius * Math.sin(startRad);
    const x2 = centerX + outerRadius * Math.cos(endRad);
    const y2 = centerY + outerRadius * Math.sin(endRad);

    const x3 = centerX + innerRadius * Math.cos(endRad);
    const y3 = centerY + innerRadius * Math.sin(endRad);
    const x4 = centerX + innerRadius * Math.cos(startRad);
    const y4 = centerY + innerRadius * Math.sin(startRad);

    const largeArc = angle > 180 ? 1 : 0;

    const path = [
      `M ${x1} ${y1}`,
      `A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${x2} ${y2}`,
      `L ${x3} ${y3}`,
      `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x4} ${y4}`,
      'Z',
    ].join(' ');

    return { path, color: item.color };
  });

  return (
    <div>
      <div className="flex items-center justify-center mb-4">
        <svg width="200" height="200" viewBox="0 0 100 100">
          {segments.map((segment, index) => (
            <path key={index} d={segment.path} fill={segment.color} />
          ))}
        </svg>
      </div>

      <div className="space-y-2">
        {data.map((item, index) => (
          <div key={index} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-sm"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-gray-700">{item.label}</span>
            </div>
            <span className="font-medium text-black">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
