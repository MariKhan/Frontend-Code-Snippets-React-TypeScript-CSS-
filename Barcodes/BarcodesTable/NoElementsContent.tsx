import React, { FC } from 'react';
import { FlexDir, Text } from 'app/styled-components/styles';
import { useTranslations } from 'next-intl';
import NoProducts from '@/icons/deliveriesList/NoProducts.svg';
import { useGetBarcodesListQuery } from 'app/store/features/deliveryFormalization/DeliveryFormalization.api';

interface NoElementsContentProps {
  deliveryId: string;
}

export const NoElementsContent: FC<NoElementsContentProps> = ({ deliveryId }) => {
  const tMain = useTranslations('main');
  const { data } = useGetBarcodesListQuery({ deliveryId });

  return (
    data?.content?.length === 0 && (
      <FlexDir dir='column' alignItems='center' justifyContent='center' height='100%' gap='24px' minHeight='400px'>
        <NoProducts />
        <FlexDir dir='column' gap='12px' alignItems='center'>
          <Text color='#1E2057' fontWeight={500} fontSize='24px'>
            {tMain('main_dontHaveBarcodes')}
          </Text>
        </FlexDir>
        <FlexDir></FlexDir>
      </FlexDir>
    )
  );
};
