import { format, addDays } from 'date-fns';
import { externalTooltipHandler } from './tooltipSettings';

const currentDate = new Date();
export const datesOfWeek: string[][] = [];

for (let i = 0; i < 31; i++) {
  const date = addDays(currentDate, -i);
  const formattedDayOfMonth = format(date, 'dd');
  const formattedDate = [formattedDayOfMonth];
  datesOfWeek.unshift(formattedDate);
}

export const data = {
  labels: datesOfWeek,
  datasets: [
    {
      data: [
        1902, 893, 1293, 723, 2341, 2113, 236, 578, 912, 2934, 345, 782, 5000, 3000, 5982, 100, 2570, 1902, 893, 1293,
        723, 1902, 893, 1293, 723, 2341, 2113, 236, 578, 912, 2934,
      ],
      borderColor: 'transparent',
    },
  ],
};

export const createGradient = (ctx: CanvasRenderingContext2D) => {
  const gradient = ctx.createLinearGradient(0, 0, 0, 250);
  gradient.addColorStop(0, 'rgba(253, 110, 8, 0.5)');
  gradient.addColorStop(1, 'rgba(217, 217, 217, 0)');
  return gradient;
};

export const options: any = {
  type: 'line',
  responsive: true,
  maintainAspectRatio: false,

  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      enabled: false,
      position: 'nearest',
      external: externalTooltipHandler,
      mode: 'index',
      intersect: false,
    },
    interaction: {
      mode: 'index',
      intersect: true,
    },
  },
  elements: {
    line: {
      tension: 0.3,
      borderWidth: 2,
    },
    point: { radius: 0 },
  },
  scales: {
    y: {
      display: false,
    },
    x: {
      max: 31,
      position: 'top',
      border: {
        dash: [7, 7],
        width: 0,
      },
      grid: {
        color: 'rgba(127, 128, 170, 0.15)',
        drawTicks: false,
        zeroLineColor: '#000',
        drawBorder: false,
      },
      ticks: {
        padding: 10,
        color: '#50528C',
        font: {
          family: 'Montserrat',
          size: 12,
        },
      },
    },
  },
};
