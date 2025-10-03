import Calculator from '@/icons/rootPage/Calculator.svg';
import GraphForPriceCalculator from '@/icons/rootPage/GraphForAnalytics.png';
import GraphForPriceCalculatorZH from '@/icons/rootPage/GraphForPriceCalculatorZH.png';
import { analyticsSellerPagePaths } from 'app/constants/pagePaths';
import { ArrowRight24BlueIcon } from 'app/styled-components/NewIcons.styled';
import { FlexDir, Text } from 'app/styled-components/styles';
import { getLocale } from 'app/utils/getLocale';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export const PriceCalculator = () => {
  const tMain = useTranslations('main');
  const router = useRouter();
  const locale = getLocale();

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
      onClick={() => router.push(analyticsSellerPagePaths.CALCULATOR)}>
      <FlexDir dir='column' gap='8px'>
        <FlexDir justifyContent='space-between'>
          <FlexDir gap='8px' alignItems='center'>
            <Text lineHeight='24px' fontSize='20px' fontWeight={500} color='#1E2057'>
              {tMain('product_priceCalculator')}
            </Text>
            <ArrowRight24BlueIcon />
          </FlexDir>
          <FlexDir gap='4px' bgColor='#FD6E08' padding='4px 8px' borderRadius='8px'>
            <Calculator />
            <Text fontWeight={500} fontSize='12px' lineHeight='16px' color='#fff'>
              {tMain('main_popular')}
            </Text>
          </FlexDir>
        </FlexDir>
        <Text lineHeight='20px' fontSize='14px' fontWeight={500} color='#7F80AA'>
          {tMain('main_calculateYourProfit')}
        </Text>
      </FlexDir>
      <FlexDir justifyContent='center' alignItems='center' width='100%' height='100%'>
        <Image
          src={locale === 'zh' ? GraphForPriceCalculatorZH : GraphForPriceCalculator}
          alt='GraphForAnalytics'
          height={0}
          width={0}
          unoptimized
          style={{ width: '100%', height: '100%', maxHeight: '114px', maxWidth: '440px', objectFit: 'contain' }}
        />
      </FlexDir>
    </FlexDir>
  );
};
