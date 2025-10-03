import { FC, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useModal } from 'app/hooks/useModal';
import { useTypedSelector } from 'app/hooks/redux';
import { useSetShopActiveMutation } from 'app/store/features/shop/shop.api';
import { StockUnitStatusSummary } from 'app/api/types/ProductsTypes';
import { FlexDir, ScrollContent } from 'app/styled-components/styles';
import { formatEnum } from 'app/utils/formatEnum';
import { useTranslations } from 'next-intl';
import { LegendColorCircle, LegendItem, LegendWrapper } from '../ShopInform.styled';
import { productsPagePaths } from 'app/constants/pagePaths';
import { ShopInformProductGraphBlockModal } from 'app/view/(root)/(employees)/company/shop/shop-inform/shop-inform-product-graph-block/modal';
import { tableInvalidateKeys } from 'app/api/graphqlApiRequests/productService/queryKeys';
import { useQueryClient } from '@tanstack/react-query';
import { Heading, Paragraph } from 'app/components/ui/Typography';

interface IShopInformProductGraphBlockLegend {
  defaultlegendShopProductData: string[];
  hoveredIndex: number | null;
  setHoveredIndex: React.Dispatch<React.SetStateAction<number | null>>;
  stockunitCount?: StockUnitStatusSummary;
  shopId: number;
}

const ShopInformProductGraphBlockLegend: FC<IShopInformProductGraphBlockLegend> = ({
  defaultlegendShopProductData,
  hoveredIndex,
  setHoveredIndex,
  stockunitCount,
  shopId,
}) => {
  const tMain = useTranslations('main');
  const tCommon = useTranslations('common');
  const router = useRouter();
  const { isOpen, openModal, closeModal } = useModal();
  const mainShopId = useTypedSelector(state => state.profileReducer?.userInfo?.mainShopId);
  const [setShopActive, { isSuccess }] = useSetShopActiveMutation();
  const [pendingClick, setPendingClick] = useState<number | null>(null);
  const queryClient = useQueryClient();

  const tabMapping: { [key: string]: number } = {
    NEW: 1,
    ON_SALE: 2,
    ON_WAY: 3,
    OUT_OF_STOCK: 4,
    PROBLEMS: 5,
    DRAFT: 6,
  };

  const switchingShop = async () => {
    if (mainShopId && shopId && Number(mainShopId) !== Number(shopId)) {
      await setShopActive(shopId)
        .unwrap()
        .then(() => {
          queryClient.invalidateQueries({ queryKey: ['ALL_SHOPS'] });
          tableInvalidateKeys.forEach(f => {
            queryClient.refetchQueries({ queryKey: [f] });
          });
        });
      queryClient.refetchQueries({ queryKey: ['ALL_SHOPS'] });
      closeModal();
      if (pendingClick !== null) {
        const url = new URL(productsPagePaths.LIST, window.location.origin);
        url.searchParams.set('variants', 'false');
        url.searchParams.set('activeTab', pendingClick.toString());
        router.push(url.toString());
      }
    }
  };

  useEffect(() => {
    if (isSuccess) {
      closeModal();
    }
  }, [isSuccess, closeModal]);

  const handleClick = (status: string) => {
    const mappedIndex = tabMapping[status];
    if (Number(mainShopId) !== Number(shopId)) {
      setPendingClick(mappedIndex);
      openModal();
    } else {
      const url = new URL(productsPagePaths.LIST, window.location.origin);
      url.searchParams.set('activeTab', mappedIndex?.toString());
      router.push(url.toString());
    }
  };

  const colors: { [key: number]: string } = {
    0: '#E4F6F4',
    1: '#F4F0FB',
    2: '#E7EAFC',
    3: '#E9E9F1',
    4: '#FBEDE5',
    5: '#F8E5E9',
  };

  const allStatus: { [key: string]: string }[] = [
    { NEW: tCommon('common_new') },
    { ON_SALE: tMain('products_onSale') },
    { ON_WAY: tMain('products_onWay') },
    { OUT_OF_STOCK: tMain('supplyQueue_supplyCardsData_outStock') },
    { PROBLEMS: tMain('products_problems') },
    { DRAFT: tMain('products_draft') },
  ];

  return (
    <LegendWrapper>
      <Heading variant='h6' color='purple-700' style={{ padding: '16px 16px 5px 16px' }}>
        {tMain('shop_shopInformProductGraphBlockLegend_chartLegends')}
      </Heading>
      <ScrollContent height='100%'>
        {stockunitCount?.totalCount
          ? stockunitCount?.statusCounts?.map((stockunit, index) => (
              <LegendItem
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => handleClick(stockunit?.status)}
                style={{
                  backgroundColor: hoveredIndex === index ? colors[hoveredIndex] : '',
                }}>
                <FlexDir alignItems='center'>
                  <LegendColorCircle style={{ backgroundColor: defaultlegendShopProductData[index] }} />
                  <Paragraph variant='middle' color='purple-800' style={{ color: defaultlegendShopProductData[index] }}>
                    {formatEnum(stockunit?.status)}
                  </Paragraph>
                </FlexDir>
                <Paragraph variant='middle' color='purple-800'>
                  {stockunit?.count}
                  <span
                    style={{
                      paddingLeft: '4px',
                      fontSize: '12px',
                      lineHeight: '16px',
                      fontWeight: 500,
                      color: '#7F80AA',
                    }}>
                    ({Math.round((stockunit?.count * 100) / stockunitCount?.totalCount)}%)
                  </span>
                </Paragraph>
              </LegendItem>
            ))
          : allStatus.map((item, index) => {
              const statusKey = Object.keys(item)[0];
              const statusValue = item[statusKey];

              return (
                <LegendItem
                  key={index}
                  onClick={() => handleClick(statusKey)}
                  style={{
                    backgroundColor: hoveredIndex === index ? colors[index] : '',
                  }}>
                  <FlexDir alignItems='center'>
                    <LegendColorCircle style={{ backgroundColor: defaultlegendShopProductData[index] }} />
                    <Paragraph
                      variant='middle'
                      color='purple-800'
                      style={{ color: defaultlegendShopProductData[index] }}>
                      {statusValue}
                    </Paragraph>
                  </FlexDir>
                  <Paragraph variant='middle' color='purple-800'>
                    0
                    <span
                      style={{
                        paddingLeft: '4px',
                        fontSize: '12px',
                        lineHeight: '16px',
                        fontWeight: 500,
                        color: '#7F80AA',
                      }}>
                      (0%)
                    </span>
                  </Paragraph>
                </LegendItem>
              );
            })}
      </ScrollContent>
      <ShopInformProductGraphBlockModal isOpen={isOpen} setOpen={closeModal} switchingShop={switchingShop} />
    </LegendWrapper>
  );
};

export default ShopInformProductGraphBlockLegend;
