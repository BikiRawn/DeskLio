
// const DonutTaskChart = () => {
//   const radius = 100;
//   const stroke = 25;
//   const normalizedRadius = radius - stroke * 0.5;
//   const circumference = normalizedRadius * 2 * Math.PI;

//   const segments = [
//     { percent: 40, color: "#7DB7E8" }, // blue
//     { percent: 35, color: "#6FCF97" }, // green
//     { percent: 60, color: "#F2C94C" }, // yellow
//     { percent: 20, color: "#EB5757" }, // red
//   ];

//   let cumulativePercent = 0;

//   return (
//     <div className="relative w-50 h-50 flex items-center justify-center">
//       <svg height={radius * 2} width={radius * 2} className="-rotate-90deg">
//         {segments.map((segment, index) => {
//           const strokeDasharray = `${
//             (segment.percent / 100) * circumference
//           } ${circumference}`;

//           const strokeDashoffset =
//             circumference - (cumulativePercent / 100) * circumference;

//           cumulativePercent += segment.percent;

//           return (
//             <circle
//               key={index}
//               stroke={segment.color}
//               fill="transparent"
//               strokeWidth={stroke}
//               strokeDasharray={strokeDasharray}
//               strokeDashoffset={strokeDashoffset}
//               r={normalizedRadius}
//               cx={radius}
//               cy={radius}
//               strokeLinecap="round"
//             />
//           );
//         })}
//       </svg>

//       {/* Center circle */}
//       <div className="absolute w-34 h-34 rounded-full bg-gray-100 dark:bg-gray-800"></div>

//       {/* Tooltip */}
//       {/* <div className="absolute -right-15 -top-20 bg-black text-white text-xs px-3 py-2 rounded-lg shadow-lg">
//         <div className="font-semibold">Task Done</div>
//         <div className="text-green-400">● 250 Tasks</div>
//       </div> */}
//     </div>
//   );
// };

// export default DonutTaskChart;


import React from 'react';
import { motion } from 'framer-motion';

const DonutTaskChart = () => {
  const radius = 100;
  const strokeWidth = 25;
  const normalizedRadius = radius - strokeWidth * 0.5;
  const circumference = normalizedRadius * 2 * Math.PI;

  const data = [
    { label: 'Design', percent: 40, color: '#3B82F6' }, // Blue
    { label: 'Dev', percent: 35, color: '#10B981' },    // Green
    { label: 'QA', percent: 60, color: '#F59E0B' },     // Yellow
    { label: 'Ops', percent: 20, color: '#EF4444' },    // Red
  ];

  // 1. Normalize data so it always forms a full circle
  const totalValue = data.reduce((sum, item) => sum + item.percent, 0);
  let cumulativePercent = 0;

  return (
    <div className="relative w-64 h-64 flex items-center justify-center">
      {/* Chart Container with shadow */}
      <svg 
        height={radius * 2} 
        width={radius * 2} 
        className="-rotate-90 drop-shadow-xl"
      >
        {data.map((segment, index) => {
          const ratio = segment.percent / totalValue;
          const strokeDasharray = `${ratio * circumference} ${circumference}`;
          const strokeDashoffset = - (cumulativePercent / totalValue) * circumference;
          
          cumulativePercent += segment.percent;

          return (
            <motion.circle
              key={index}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
              stroke={segment.color}
              fill="transparent"
              strokeWidth={strokeWidth}
              strokeDasharray={strokeDasharray}
              r={normalizedRadius}
              cx={radius}
              cy={radius}
              strokeLinecap="round"
              className="cursor-pointer hover:opacity-80 transition-opacity"
            />
          );
        })}
      </svg>

      {/* Premium Glassmorphic Center */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md p-4 rounded-full shadow-inner border border-white/20">
          <span className="text-2xl font-bold text-gray-800 dark:text-white">
            {totalValue}
          </span>
          <span className="text-xs text-gray-500 uppercase tracking-wider block">Tasks</span>
        </div>
      </div>
    </div>
  );
};

export default DonutTaskChart;