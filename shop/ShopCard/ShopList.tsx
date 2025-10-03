import { Skeleton } from '@mui/material';
import { ShopLessInfoDto } from 'app/api/types/userServiceTypes';
import { Button } from 'app/components/ui';
import { Heading, Paragraph } from 'app/components/ui/Typography';
import { VerticalScrollbarWithAnimation } from 'app/components/VerticalScrollbarWithAnimation';
import { shopPagePaths } from 'app/constants/pagePaths';
import {
  Plus68Icon,
  PlusCircleOpacity36Icon,
  SearchNotFoundOrangeIcon,
  StoreIcon,
} from 'app/styled-components/NewIcons.styled';
import { FlexDir, Text } from 'app/styled-components/styles';
import { IShopList } from 'app/utils/interfaces';
import ShopCard from 'app/view/(root)/(employees)/company/shop/ShopCard/ShopCard';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { FC, useRef } from 'react';

export const ShopList: FC<IShopList> = ({ shops, isShopsLoading, shopsCount, onScrollHandler }) => {
  const router = useRouter();
  const tMain = useTranslations('main');
  const tCommon = useTranslations('common');
  const parentRef = useRef<HTMLDivElement>(null);

  return (
    <div
      style={{
        flexGrow: '1',
        overflow: 'auto',
        display: shops?.totalElements === 0 ? 'flex' : '',
        justifyContent: shops?.totalElements === 0 ? 'center' : '',
      }}>
      {shopsCount === 0 && shops?.totalElements === 0 && !isShopsLoading && (
        <FlexDir dir='column' alignItems='center' alignSelf='center'>
          <StoreIcon />
          <FlexDir alignSelf='center' mb='12px' mt='32px'>
            <Heading variant='h2' color='purple-800' style={{ textAlign: 'center' }}>
              {tMain('shop_shopList_dontHaveActiveShops')}
            </Heading>
          </FlexDir>
          <Paragraph variant='large' color='purple-600' style={{ marginBottom: '32px' }}>
            {tMain('shop_shopList_startOwnShop')}
          </Paragraph>
          <FlexDir>
            <Button
              background='#FD6E08'
              hoverColor='#DC5F05'
              gap='12px'
              height='44px'
              fontSize='14px'
              icon
              iconPadding='4px 23px 4px 4px'
              onClick={() => router.push(shopPagePaths.SHOP_CREATE)}>
              <PlusCircleOpacity36Icon />
              {tCommon('common_addShop')}
            </Button>
          </FlexDir>
        </FlexDir>
      )}

      {Number(shops?.totalElements) > 0 ? (
        <VerticalScrollbarWithAnimation onScroll={onScrollHandler} scrollableRef={parentRef}>
          <FlexDir
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
              rowGap: '16px',
              columnGap: '16px',
              padding: '22px 0 22px 0',
              flexWrap: 'wrap',
            }}>
            {isShopsLoading
              ? [1, 2, 3, 4, 5, 6, 7, 8].map((_, index) => (
                  <Skeleton key={index} variant='rectangular' width={265} height={235} style={{ borderRadius: 16 }} />
                ))
              : Number(shops?.totalElements) > 0 &&
                !isShopsLoading &&
                shops?.content?.map((shops: ShopLessInfoDto) => <ShopCard key={shops?.id} {...shops} />)}

            {shops?.totalElements && shops?.totalElements >= 1 && (
              <FlexDir
                justifyContent='center'
                alignItems='center'
                mt='10px'
                dir='column'
                width='261px'
                gap='20px'
                borderRadius='20px'
                border=' 1px solid rgba(127, 128, 170, 0.20)'
                bgColor='rgba(241, 241, 246, 0.50)'
                cursor='pointer'
                onClick={() => router.push(shopPagePaths.SHOP_CREATE)}>
                <Plus68Icon />

                <Paragraph variant='large' ellipsis color='purple-700' style={{ textAlign: 'center' }}>
                  {tMain('shop_shopList_AddAShop')}
                </Paragraph>
              </FlexDir>
            )}
          </FlexDir>
        </VerticalScrollbarWithAnimation>
      ) : (
        shopsCount !== 0 &&
        shops?.totalElements === 0 && (
          <FlexDir dir='column' alignSelf='center' alignItems='center'>
            <SearchNotFoundOrangeIcon style={{ marginBottom: '40px' }} />
            <Heading variant='h2' ellipsis color='purple-800' style={{ marginBottom: '18px', textAlign: 'center' }}>
              {tCommon('common_nothingWasFound')}
            </Heading>
            <Paragraph variant='large' color='purple-700' style={{ opacity: 0.6, textAlign: 'center', width: '364px' }}>
              {tMain('shop_shopList_notFindActiveShops')}
            </Paragraph>
          </FlexDir>
        )
      )}
    </div>
  );
};
