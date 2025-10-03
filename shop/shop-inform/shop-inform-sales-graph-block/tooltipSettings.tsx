export const getOrCreateTooltip = (chart: {
  canvas: { parentNode: { querySelector: (arg0: string) => any; appendChild: (arg0: any) => void } };
}) => {
  let tooltipEl = chart.canvas.parentNode.querySelector('div');

  if (!tooltipEl) {
    tooltipEl = document.createElement('div');
    tooltipEl.style.minWidth = '137px';
    tooltipEl.style.width = 'auto';
    tooltipEl.style.height = '64px';
    tooltipEl.style.padding = '8px';
    tooltipEl.style.background = '#FFF';
    tooltipEl.style.border = '1px solid #F1F1F6';
    tooltipEl.style.boxShadow = '0px 12px 20px -10px rgba(30, 32, 87, 0.06)';
    tooltipEl.style.borderRadius = '8px';
    tooltipEl.style.color = '#7F80AA';
    tooltipEl.style.opacity = 1;
    tooltipEl.style.pointerEvents = 'none';
    tooltipEl.style.position = 'absolute';
    tooltipEl.style.transform = 'translate(5%, 0)';
    tooltipEl.style.transition = 'all .1s ease';

    const table = document.createElement('table');
    table.style.margin = '0px';
    table.style.width = '100%';

    tooltipEl.appendChild(table);
    chart.canvas.parentNode.appendChild(tooltipEl);
  }

  return tooltipEl;
};

export const externalTooltipHandler = (context: { chart: any; tooltip: any }) => {
  const { chart, tooltip } = context;
  const tooltipEl = getOrCreateTooltip(chart);

  if (tooltip.opacity === 0) {
    tooltipEl.style.opacity = 0;
    return;
  }

  if (tooltip.body) {
    const bodyLines = tooltip.body.map((b: { lines: any }) => b.lines);

    const tableBody = document.createElement('tbody');
    bodyLines.forEach((body: string[], i: string | number) => {
      body.forEach(text => {
        const trimmedText = text.replace(/\s/g, '');

        const salesValue = parseFloat(trimmedText);
        const revenueValue = salesValue * 2;

        const trLabel = document.createElement('tr');
        const trValue = document.createElement('tr');

        const tdLabel = document.createElement('td');
        tdLabel.style.borderWidth = '0px';
        tdLabel.style.fontSize = '14px';
        tdLabel.style.lineHeight = '24px';

        const labelSales = document.createElement('span');
        labelSales.style.color = '#7F80AA';
        labelSales.textContent = 'Sales: ';

        const valueSales = document.createElement('span');
        valueSales.style.color = '#FD6E08';
        valueSales.textContent = salesValue.toLocaleString('en-US').replace(/,/g, ' ');

        tdLabel.appendChild(labelSales);
        tdLabel.appendChild(valueSales);

        const tdValue = document.createElement('td');
        tdValue.style.borderWidth = '0px';
        tdValue.style.fontSize = '14px';
        tdValue.style.lineHeight = '20px';

        const labelRevenue = document.createElement('span');
        labelRevenue.style.color = '#7F80AA';
        labelRevenue.textContent = 'Revenue: ';

        const valueRevenue = document.createElement('span');
        valueRevenue.style.color = '#46BC44';
        valueRevenue.textContent = revenueValue.toLocaleString('en-US').replace(/,/g, ' ') + '$';

        tdValue.appendChild(labelRevenue);
        tdValue.appendChild(valueRevenue);

        trLabel.appendChild(tdLabel);
        trValue.appendChild(tdValue);

        tableBody.appendChild(trLabel);
        tableBody.appendChild(trValue);
      });
    });

    const tableRoot = tooltipEl.querySelector('table');

    while (tableRoot.firstChild) {
      tableRoot.firstChild.remove();
    }
    tableRoot.appendChild(tableBody);
  }

  const positionX = chart.canvas.offsetLeft + tooltip.caretX;
  const positionY = chart.canvas.offsetTop + tooltip.caretY;
  const tooltipWidth = tooltipEl.offsetWidth;
  const tooltipHeight = tooltipEl.offsetHeight;
  const chartWidth = chart.canvas.offsetWidth;
  const chartHeight = chart.canvas.offsetHeight;

  // let tooltipLeft = positionX + 10;
  let tooltipLeft = positionX - 5;
  let tooltipTop = positionY - tooltipHeight - 10;

  if (tooltipLeft + tooltipWidth > chartWidth) {
    tooltipLeft = positionX - tooltipWidth - 10;
  }

  // if (positionX < 30) {
  //   tooltipLeft = positionX + 10;
  // } else if (tooltipLeft < 10) {
  //   tooltipLeft = 10;
  // }

  if (tooltipTop < 10) {
    tooltipTop = 10;
  }

  tooltipEl.style.left = tooltipLeft + 'px';
  tooltipEl.style.top = tooltipTop + 'px';
  tooltipEl.style.opacity = '1';
  tooltipEl.style.font = chart.tooltip.options.bodyFont.string;
  tooltipEl.style.padding = `${chart.tooltip.options.padding}px ${chart.tooltip.options.padding}px`;
};
