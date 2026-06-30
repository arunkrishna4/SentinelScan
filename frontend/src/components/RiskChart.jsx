import { useEffect, useRef } from 'react';
import {
  Chart,
  ArcElement,
  DoughnutController,
  LineController,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';
import '/src/assets/css/RiskChart.css';

Chart.register(
  DoughnutController,
  LineController,
  ArcElement,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

const DOUGHNUT_COLORS = ['#FF4C6A', '#FB923C', '#FBBF24', '#34D399'];
const LINE_COLOR = '#00D4FF';

const RiskChart = ({ type, data, labels, title }) => {
  const canvasRef = useRef(null);
  const chartInstanceRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    if (chartInstanceRef.current) chartInstanceRef.current.destroy();

    const isDoughnut = type === 'doughnut';

    const chart = new Chart(canvasRef.current, {
      type,
      data: {
        labels,
        datasets: [
          isDoughnut
            ? {
              data,
              backgroundColor: DOUGHNUT_COLORS,
              borderWidth: 2,
              borderColor: '#111827',
              hoverOffset: 6,
            }
            : {
              data,
              borderColor: LINE_COLOR,
              backgroundColor: 'rgba(0, 212, 255, 0.08)',
              borderWidth: 2,
              pointBackgroundColor: LINE_COLOR,
              pointBorderColor: '#111827',
              pointBorderWidth: 2,
              pointRadius: 4,
              pointHoverRadius: 6,
              tension: 0.4,
              fill: true,
            },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: isDoughnut,
            position: 'bottom',
            labels: {
              color: '#64748B',
              padding: 16,
              boxWidth: 10,
              boxHeight: 10,
              font: { size: 11 },
            },
          },
          tooltip: {
            backgroundColor: '#1E293B',
            borderColor: '#334155',
            borderWidth: 1,
            titleColor: '#CBD5E1',
            bodyColor: '#94A3B8',
            padding: 10,
            mode: 'index',
            intersect: false,
          },
        },
        scales: isDoughnut
          ? {}
          : {
            x: {
              grid: { color: 'rgba(255,255,255,0.04)', drawBorder: false },
              ticks: { color: '#475569', font: { size: 11 } },
            },
            y: {
              beginAtZero: true,
              grid: { color: 'rgba(255,255,255,0.04)', drawBorder: false },
              ticks: { color: '#475569', font: { size: 11 } },
            },
          },
      },
    });

    chartInstanceRef.current = chart;
    return () => { chart.destroy(); chartInstanceRef.current = null; };
  }, [type, data, labels]);

  return (
    <div className="rc-wrap">
      {title ? (
        <p className="rc-title">{title}</p>
      ) : null}
      <div style={{ height: type === 'doughnut' ? 220 : 180, position: 'relative' }}>
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
};

export default RiskChart;