import GraphForAnalytics from '@/icons/rootPage/GraphforPriceCalculator.png';
import { ArrowRight24BlueIcon } from 'app/styled-components/NewIcons.styled';
import { FlexDir, Text } from 'app/styled-components/styles';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

export const Analytics = () => {
  const tMain = useTranslations('main');
  return (
    <FlexDir
      dir='column'
      style={{ flex: '1 1 calc(33.3% - 20px)', cursor: 'pointer' }}
      height='232px'
      padding='20px'
      bgColor='#fff'
      borderRadius='24px'
      gap='10px'
      justifyContent='space-between'
      onClick={() => {}}>
      <FlexDir dir='column' gap='8px'>
        <FlexDir gap='8px' alignItems='center'>
          <Text lineHeight='24px' fontSize='20px' fontWeight={500} color='#1E2057'>
            {tMain('productDrawer_productPageSlider_buttons_analytics')}
          </Text>
          <ArrowRight24BlueIcon />
        </FlexDir>
        <Text lineHeight='20px' fontSize='14px' fontWeight={500} color='#7F80AA'>
          {tMain('main_detailedStatisticYourSales')}
        </Text>
      </FlexDir>
      <FlexDir justifyContent='center' alignItems='center' width='100%' height='100%'>
        <Image
          src={GraphForAnalytics}
          alt='GraphForPriceCalculator'
          height={0}
          width={0}
          unoptimized
          style={{ width: '100%', height: '100%', maxHeight: '114px', maxWidth: '440px', objectFit: 'contain' }}
        />
      </FlexDir>
    </FlexDir>
  );
};
