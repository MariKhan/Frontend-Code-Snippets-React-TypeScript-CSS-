'use client';
import { Skeleton } from '@mui/material';
import { PageAvatar } from 'app/components/PageAvatar';
import { AvatarForm } from 'app/components/ui/ImageUploading/AvatarUpload/AvatarForm';
import StatusLabel from 'app/components/ui/StatusLabel';
import { useGetShopInfoQuery } from 'app/store/features/shop/shop.api';
import { ArrowLeftBlueIcon, UserCircle16Icon } from 'app/styled-components/NewIcons.styled';
import { FlexDir } from 'app/styled-components/styles';
import { ImageHoverStyled } from 'app/view/(root)/(employees)/company/info/CompanyInfo.styled';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import React, { FC, useRef, useState } from 'react';
import ShopInformBlock from './ShopInformBlock';
import ShopInformEmployeesBlock from './ShopInformEmployeesBlock';
import ShopInformProductGraphBlock from './shop-inform-product-graph-block/ShopInformProductGraphBlock';
import ShopInformSalesGraphBlock from './shop-inform-sales-graph-block/ShopInformSalesGraphBlock';
import { PageSpinner } from 'app/components/ui/Spinners/PageSpinner.styled';
import { VerticalScrollbarWithAnimation } from 'app/components/VerticalScrollbarWithAnimation';
import { Dialog } from '@mui/material';
import { Heading } from 'app/components/ui/Typography';

const ShopInform: FC<{ shopId: number }> = ({ shopId }) => {
  const router = useRouter();
  const tCommon = useTranslations('common');
  const tTooltip = useTranslations('tooltip');
  const parentRef = useRef<HTMLDivElement>(null);

  const {
    data: shopInfo,
    isLoading: isShopInfoLoading,
    refetch: refetchShopInfo,
  } = useGetShopInfoQuery(shopId, { skip: !shopId });

  const [avatar, setAvatar] = useState<string>('');
  const imageAvatar = shopInfo?.avatarLink ?? '';
  return isShopInfoLoading ? (
    <FlexDir width='100%' height='100%' alignItems='center' justifyContent='center'>
      <PageSpinner />
    </FlexDir>
  ) : (
    <FlexDir dir='column' width='100%' height='100%'>
      <FlexDir gap='12px' alignItems='center' mb='20px' style={{ cursor: 'pointer' }} onClick={() => true}>
        <ArrowLeftBlueIcon onClick={() => router.back()} style={{ cursor: 'pointer' }} />
        {!isShopInfoLoading ? (
          <ImageHoverStyled onClick={() => setAvatar('avatarForm')}>
            <PageAvatar loading={isShopInfoLoading} src={imageAvatar} />
          </ImageHoverStyled>
        ) : (
          <Skeleton variant='rounded' width={52} height={56} style={{ borderRadius: '30px' }} />
        )}
        <Dialog
          open={avatar === 'avatarForm'}
          onClose={setAvatar}
          PaperProps={{
            sx: {
              maxWidth: '520px',
              width: '520px',
              borderRadius: '40px',
              padding: '40px',
            },
          }}>
          <AvatarForm
            entityId={shopId}
            isInfoLoading={isShopInfoLoading}
            refetchInfo={refetchShopInfo}
            setAvatar={setAvatar}
            entityType='shop'
            tooltipText={tTooltip('tooltip_uploadPictureThatWillHelpYouRecognize')}
          />
        </Dialog>
        <Heading variant='h3' color='purple-800'>
          {shopInfo?.name}
        </Heading>
        <StatusLabel
          icon={<UserCircle16Icon />}
          titleLabel={tCommon('common_owner')}
          bgColor='#FD6E08'
          textColor='#FFF'
        />
      </FlexDir>

      <VerticalScrollbarWithAnimation scrollableRef={parentRef} scrollBehavior>
        <FlexDir dir='column' gap='20px' width='100%' height='100%' style={{ overflow: 'auto' }}>
          <FlexDir width='100%' gap='20px' height='240px'>
            <ShopInformBlock shopInfo={shopInfo} />
            <ShopInformSalesGraphBlock />
          </FlexDir>

          <FlexDir gap='20px' width='100%' height='416px'>
            <ShopInformEmployeesBlock shopId={shopId} />
            <ShopInformProductGraphBlock shopId={shopId} />
          </FlexDir>
        </FlexDir>
      </VerticalScrollbarWithAnimation>
    </FlexDir>
  );
};

export default ShopInform;
