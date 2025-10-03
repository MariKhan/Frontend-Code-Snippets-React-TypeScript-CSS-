import ArrowRight from '@/icons/rootPage/ArrowRight.svg';
import NewProductsIcon from '@/icons/rootPage/NewProductsIcon.svg';
import OnSaleProductsIcon from '@/icons/rootPage/OnSaleProducts.svg';
import OnWayProductsIcon from '@/icons/rootPage/OnWayProducts.svg';
import { ProductWidgetResponseDto } from '@/types/ProductsTypes';
import { productsPagePaths } from 'app/constants/pagePaths';
import { FlexDir, Text } from 'app/styled-components/styles';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';

export const Products = ({ data }: { data?: ProductWidgetResponseDto }) => {
  const tMain = useTranslations('main');
  const router = useRouter();

  const handleClick = (tab: string) => {
    const url = new URL(productsPagePaths.LIST, window.location.origin);
    url.searchParams.set('activeTab', tab);
    router.push(url.toString());
  };
  return (
    <FlexDir dir='column' gap='8px' style={{ flex: '1 1 calc(33.3% - 20px)' }}>
      <FlexDir
        justifyContent='space-between'
        padding='14px 20px'
        borderRadius='12px'
        bgColor='#fff'
        alignItems='center'>
        <FlexDir dir='column'>
          <FlexDir gap='4px' style={{ cursor: 'pointer' }} onClick={() => handleClick('1')}>
            <Text lineHeight='20px' fontSize='14px' fontWeight={500} color='#50528C'>
              {tMain('main_newProducts')}
            </Text>
            <ArrowRight />
          </FlexDir>
          <Text lineHeight='24px' fontSize='17px' fontWeight={500} color='#1E2057'>
            {data?.new ?? 0}
          </Text>
        </FlexDir>
        <NewProductsIcon />
      </FlexDir>
      <FlexDir
        justifyContent='space-between'
        padding='14px 20px'
        borderRadius='12px'
        bgColor='#fff'
        alignItems='center'>
        <FlexDir dir='column'>
          <FlexDir gap='4px' style={{ cursor: 'pointer' }} onClick={() => handleClick('3')}>
            <Text lineHeight='20px' fontSize='14px' fontWeight={500} color='#50528C'>
              {tMain('products_onWay')}
            </Text>
            <ArrowRight />
          </FlexDir>
          <Text lineHeight='24px' fontSize='17px' fontWeight={500} color='#1E2057'>
            {data?.onWay ?? 0}
          </Text>
        </FlexDir>
        <OnWayProductsIcon />
      </FlexDir>
      <FlexDir
        justifyContent='space-between'
        padding='14px 20px'
        borderRadius='12px'
        bgColor='#fff'
        alignItems='center'>
        <FlexDir dir='column'>
          <FlexDir gap='4px' style={{ cursor: 'pointer' }} onClick={() => handleClick('2')}>
            <Text lineHeight='20px' fontSize='14px' fontWeight={500} color='#50528C'>
              {tMain('products_onSale')}
            </Text>
            <ArrowRight />
          </FlexDir>
          <Text lineHeight='24px' fontSize='17px' fontWeight={500} color='#1E2057'>
            {data?.sale ?? 0}
          </Text>
        </FlexDir>
        <OnSaleProductsIcon />
      </FlexDir>
    </FlexDir>
  );
};
