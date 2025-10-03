import { FC } from 'react';
import { BarcodesHeader } from './BarcodesHeader';
import { BarcodesFilters } from './BarcodesFilters';
import { FlexDir } from 'app/styled-components/styles';
import { BarcodeInfoDtoPage } from '@/types/DeliveryAndSupply';

interface BarcodesHeaderProps {
  deliveryId: string;
  data?: BarcodeInfoDtoPage;
}

export const BarcodesSettings: FC<BarcodesHeaderProps> = ({ deliveryId, data }) => {
  return (
    <FlexDir dir='column' gap='20px' mb='12px'>
      <BarcodesHeader deliveryId={deliveryId} data={data} />
      <BarcodesFilters data={data} />
    </FlexDir>
  );
};
