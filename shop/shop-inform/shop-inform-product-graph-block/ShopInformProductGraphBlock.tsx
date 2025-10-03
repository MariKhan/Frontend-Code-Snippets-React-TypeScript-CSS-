'use client';
import { useQueryClient } from '@tanstack/react-query';
import { PRODUCTS_LIST } from 'app/api/graphqlApiRequests/productService/queryKeys';
import { productsPagePaths } from 'app/constants/pagePaths';
import { useTypedSelector } from 'app/hooks/redux';
import { useModal } from 'app/hooks/useModal';
import { useGetStockunitCountQuery } from 'app/store/features/products/products.api';
import { useSetShopActiveMutation } from 'app/store/features/shop/shop.api';
import { ArrowRight24Icon, PlusOrangeIcon } from 'app/styled-components/NewIcons.styled';
import { FlexDir } from 'app/styled-components/styles';
import { ArcElement, Chart } from 'chart.js';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { FC, useState } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { ShopInformProductGraphBlockModal } from './modal';
import ShopInformProductGraphBlockLegend from './ShopInformProductGraphBlockLegend';
import {
  defaultlegendShopProductData,
  fadedlegendShopProductData,
  options,
  plugins,
} from './ShopInformProductGraphBlockSettings';
import { Skeleton } from '@mui/material';
import { StockUnitStatusSummary } from 'app/api/types/ProductsTypes';
import { Paragraph } from 'app/components/ui/Typography';
import { normalizeMinValueDounghat } from 'app/utils/normalizeMinValueDounghat';

Chart.register(ArcElement);

interface IShopInformProductGraphBlock {
  shopId: number;
}

const ShopInformProductGraphBlock: FC<IShopInformProductGraphBlock> = ({ shopId }) => {
  const tMain = useTranslations('main');
  const tCommon = useTranslations('common');
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data: stockunitCount, isLoading } = useGetStockunitCountQuery(shopId, { skip: !shopId });
  const [setShopActive, isSuccess] = useSetShopActiveMutation();

  const mainShopId = useTypedSelector(state => state.profileReducer?.userInfo?.mainShopId);

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { isOpen, openModal, closeModal } = useModal();

  const noStockunitCountData = [50, 50, 50, 50, 50, 50];

  const sort = stockunitCount?.statusCounts ? [...stockunitCount.statusCounts].sort((a, b) => b?.count - a?.count) : [];

  const sortedStockunitCount = {
    ...stockunitCount,
    statusCounts: [...sort],
  };
  const getBackgroundColors = () => {
    if (stockunitCount?.totalCount) {
      return defaultlegendShopProductData.map((color, index) => {
        if (hoveredIndex === null) {
          return color;
        } else {
          return index === hoveredIndex ? color : fadedlegendShopProductData[index];
        }
      });
    } else {
      return fadedlegendShopProductData;
    }
  };

  const stockunitCountData = stockunitCount?.totalCount
    ? sortedStockunitCount && sortedStockunitCount?.statusCounts?.map(x => x.count)
    : noStockunitCountData;

  const data = {
    labels: defaultlegendShopProductData,
    datasets: [
      {
        data: normalizeMinValueDounghat(stockunitCountData),
        backgroundColor: getBackgroundColors(),
        borderWidth: 0,
      },
    ],
  };

  const generateLegendHTML = () => {
    return (
      <ShopInformProductGraphBlockLegend
        defaultlegendShopProductData={defaultlegendShopProductData}
        hoveredIndex={hoveredIndex}
        setHoveredIndex={setHoveredIndex}
        stockunitCount={sortedStockunitCount as StockUnitStatusSummary}
        shopId={shopId}
      />
    );
  };

  const switchingShopOpenModal = () => {
    if (mainShopId && shopId && Number(mainShopId) !== Number(shopId)) {
      openModal();
    }
    if (Number(mainShopId) === Number(shopId) && !stockunitCount?.totalCount) {
      router.push(productsPagePaths.CREATE);
    } else if (Number(mainShopId) === Number(shopId) && stockunitCount?.totalCount) {
      router.push(productsPagePaths.LIST);
    }
  };

  const switchingShop = () => {
    if (!shopId) return;
    setShopActive(shopId);

    if (isSuccess && !stockunitCount?.totalCount) {
      router.push(productsPagePaths.CREATE);
    }
    if (isSuccess && stockunitCount?.totalCount) {
      router.push(productsPagePaths.LIST);
      queryClient.invalidateQueries({
        queryKey: [PRODUCTS_LIST],
      });
    }
  };

  return (
    <>
      <FlexDir
        width='50%'
        height='100%'
        borderRadius='16px'
        bColor='rgba(234, 234, 239, 1)'
        bgColor='#FFF'
        padding='24px'
        dir='column'>
        <FlexDir mb='24px' justifyContent='space-between'>
          <Paragraph variant='large' color='purple-800'>
            {tCommon('common_products')}
          </Paragraph>

          {stockunitCount?.totalCount ? (
            <FlexDir alignItems='center' gap='17px' onClick={switchingShopOpenModal} style={{ cursor: 'pointer' }}>
              <Paragraph variant='middle' color='orange'>
                {tMain('shop_shopInformEmployeesBlock_seeAll')}
              </Paragraph>
              <ArrowRight24Icon />
            </FlexDir>
          ) : (
            <FlexDir alignItems='center' gap='8px' onClick={switchingShopOpenModal} style={{ cursor: 'pointer' }}>
              <Paragraph variant='middle' color='orange'>
                {tMain('main_addProducts')}
              </Paragraph>
              <PlusOrangeIcon />
            </FlexDir>
          )}
        </FlexDir>

        <FlexDir width='100%' gap='15px'>
          {isLoading ? (
            <Skeleton variant='circular' sx={{ width: '316px', height: '316px' }} />
          ) : (
            <div style={{ width: '260px', position: 'relative' }}>
              <Doughnut data={data} plugins={plugins} options={options} />

              <FlexDir
                dir='column'
                width='100%'
                alignItems='center'
                mt='-36px'
                justifyContent='space-between'
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: 0,
                }}>
                <Paragraph variant='large' color='purple-800' style={{ marginBottom: '8px' }}>
                  {stockunitCount?.totalCount}
                </Paragraph>

                <Paragraph variant='large' color='purple-600'>
                  {tMain('shop_shopInformProductGraphBlock_totalProducts')}
                </Paragraph>
              </FlexDir>
            </div>
          )}

          {isLoading ? (
            <Skeleton
              variant='rounded'
              sx={{
                width: '280px',
                height: '316px',
                borderRadius: '16px',
              }}
            />
          ) : (
            generateLegendHTML()
          )}
        </FlexDir>
      </FlexDir>

      <ShopInformProductGraphBlockModal isOpen={isOpen} setOpen={closeModal} switchingShop={switchingShop} />
    </>
  );
};

export default ShopInformProductGraphBlock;
