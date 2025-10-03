'use client';
import Box64 from '@/icons/Box64.svg';
import { FlexDir } from 'app/styled-components/styles';
import { tabsShopInformSalesGraphBlock } from 'app/utils/constants';
import TabComponent from 'app/view/(root)/(employees)/company/tab-component/TabComponent';
import type { ChartData } from 'chart.js';
import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { Chart } from 'react-chartjs-2';
import { createGradient, data, datesOfWeek, options } from './ShopInformSalesGraphBlockSettings';
import { Heading, Paragraph } from 'app/components/ui/Typography';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, LineController, Tooltip, Legend, Filler);

const ShopInformSalesGraphBlock = () => {
  const tMain = useTranslations('main');
  const tLeads = useTranslations('leads');

  const [activeTab, setActiveTab] = useState<number>(0);
  const [period, setPeriod] = useState<string[]>([]);
  const [newData, setNewData] = useState<any[]>([]);
  const chartRef = useRef<ChartJS>(null);
  const [chartData, setChartData] = useState<ChartData<'line'>>({
    datasets: [],
  });

  useEffect(() => {
    const chart = chartRef?.current;

    if (!chart) {
      return;
    }

    const chartData = {
      ...data,
      labels: datesOfWeek,
      datasets: data?.datasets?.map(dataset => ({
        ...dataset,
        borderColor: '#FD6E08',
        backgroundColor: createGradient(chart.ctx),
        fill: true,
        maintainAspectRatio: false,
        interaction: {
          intersect: false,
          mode: 'index',
        },
      })),
    };
    setChartData(chartData);
  }, [chartRef]);

  return (
    <FlexDir
      width='50%'
      height='100%'
      borderRadius='16px'
      bColor='rgba(234, 234, 239, 1)'
      bgColor='#FFF'
      padding='24px'
      dir='column'
      justifyContent='start'>
      <FlexDir width='100%' justifyContent='space-between' alignItems='center'>
        {newData.length > 0 ? (
          <>
            <Paragraph variant='large' color='purple-800' style={{ marginBottom: '24px' }}>
              {tMain('productDrawer_ProductDrawerSalesGraph_salesData')}
              {period.length > 0 && (
                <>
                  <span
                    style={{
                      fontSize: '14px',
                      lineHeight: '24px',
                      color: '#7F80AA',
                    }}>{`${datesOfWeek[0]}.05.2024 - `}</span>
                  <span style={{ fontSize: '14px', lineHeight: '24px', color: '#7F80AA' }}>
                    {`${datesOfWeek[datesOfWeek.length - 1]}.06.2024`}
                  </span>
                </>
              )}
            </Paragraph>
            <TabComponent
              mb='24px'
              tabs={tabsShopInformSalesGraphBlock(tLeads)}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              widthContainer='279px'
              heightContainer='36px'
              activeTabBgColor='#FFF'
              activeTabHeight='28px'
              activeTabTextColor='#50528C'
              changeColorTo='#50528C'
            />
          </>
        ) : (
          <Paragraph variant='large' color='purple-800'>
            {tMain('productDrawer_ProductDrawerSalesGraph_salesData')}
          </Paragraph>
        )}
      </FlexDir>

      {newData.length > 0 ? (
        <FlexDir
          height='220px'
          borderRadius='16px'
          border='1px solid #F1F1F6'
          bgColor='rgba(241, 241, 246, 0.25)'
          width='100%'
          style={{ overflow: 'hidden', position: 'relative' }}>
          <div style={{ position: 'absolute', left: '0', right: '0', bottom: '-5px', width: '100%', height: '100%' }}>
            <Chart ref={chartRef} type='line' data={chartData} options={options} />
          </div>
        </FlexDir>
      ) : (
        <FlexDir dir='column' gap='12px' justifyContent='center' alignItems='center' mt='auto'>
          <Box64 style={{ marginBottom: '10px' }} />
          <Heading variant='h4' color='purple-800'>
            {tMain('main_noSales')}
          </Heading>
          <Paragraph variant='small' color='purple-700' style={{ opacity: 0.6 }}>
            {tMain('main_productNotBeenBoughtYet')}
          </Paragraph>
        </FlexDir>
      )}
    </FlexDir>
  );
};

export default ShopInformSalesGraphBlock;
