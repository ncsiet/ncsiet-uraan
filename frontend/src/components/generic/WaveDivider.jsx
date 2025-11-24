'use client';

const WaveDivider = ({
  position = 'top', // 'top' or 'bottom'
  color = 'white', // 'white', 'gray', 'blue', etc.
  className = ''
}) => {
  const isTop = position === 'top';

  // Tailwind color mapping
  const colorMap = {
    white: '#ffffff',
    gray: '#f9fafb',
    'gray-dark': '#111827',
    blue: '#2563eb',
    cyan: '#06b6d4',
  };

  const fillColor = colorMap[color] || '#ffffff';

  return (
    <div className={`w-full bg-white ${className}`} style={{ lineHeight: 0 }}>
      <svg
        className="w-full"
        style={{
          display: 'block',
          height: '100px',
          transform: isTop ? 'scaleY(1)' : 'scaleY(-1)'
        }}
        viewBox="0 0 1440 100"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <path
          d="M0,50 C360,90 720,10 1080,50 C1260,70 1350,30 1440,50 L1440,100 L0,100 Z"
          fill={fillColor}
        />
      </svg>
    </div>
  );
};

export default WaveDivider;
