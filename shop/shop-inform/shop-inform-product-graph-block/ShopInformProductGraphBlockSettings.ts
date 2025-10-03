import {
  Color as ChartJSColor,
  Plugin as ChartJSPlugin,
  DoughnutController as ChartJSDoughnutController,
} from 'chart.js';

export const defaultlegendShopProductData: string[] = [
  '#14C5A5',
  '#7020D7',
  '#3353F4',
  '#50528C',
  '#FD6E08',
  '#DB1E36',
];
export const fadedlegendShopProductData: string[] = ['#C4F0E8', '#DBC7F5', '#CCD4FC', '#F6C7CD', '#D3D4E2', '#FFDBC1'];

interface Round {
  x: number;
  y: number;
  radius: number;
  arcColor: ChartJSColor;
}
export const plugins: ChartJSPlugin<'doughnut'>[] = [
  {
    id: 'arcCaps',
    afterUpdate: chart => {
      const { data, controller } = chart.getDatasetMeta(0);
      const { outerRadius, innerRadius } = controller as ChartJSDoughnutController;
      for (let i = data.length - 1; i >= 0; --i) {
        const arc: any = data[i];
        const radiusLength = outerRadius - innerRadius;

        arc.round = {
          x: (chart.chartArea.left + chart.chartArea.right) / 2,
          y: (chart.chartArea.top + chart.chartArea.bottom) / 2,
          radius: innerRadius + radiusLength / 2,
          arcColor: arc.options.backgroundColor as ChartJSColor,
        };
      }
    },

    afterDraw: chart => {
      const { ctx } = chart;
      const { data } = chart.getDatasetMeta(0);

      for (let i = data.length - 1; i >= 0; --i) {
        const arc: any = data[i];
        const round = arc.round as Round;
        const props = (arc as any).getProps(['startAngle', 'endAngle', 'innerRadius', 'outerRadius', 'circumference']);
        const endAngle = Math.PI / 2 - props.endAngle;

        ctx.save();
        ctx.translate(round.x, round.y);
        ctx.fillStyle = 'white';
        ctx.beginPath();
        ctx.arc(
          round.radius * Math.sin(endAngle),
          round.radius * Math.cos(endAngle),
          props.outerRadius - props.innerRadius,
          0 + props.endAngle,
          Math.PI + props.endAngle,
        );
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = arc.options.backgroundColor as ChartJSColor;
        ctx.beginPath();
        ctx.arc(
          round.radius * Math.sin(endAngle),
          round.radius * Math.cos(endAngle),
          (props.outerRadius - props.innerRadius) / 2,
          0,
          Math.PI * 2,
        );
        ctx.closePath();
        ctx.fill();

        ctx.restore();
      }
    },
  },
];

export const options = {
  maintainAspectRatio: false,
  responsive: true,
  cutout: '85%',

  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      enabled: false,
    },
  },
  elements: {
    arc: { borderWidth: 0 },
  },
};
