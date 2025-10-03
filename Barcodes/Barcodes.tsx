'use client';
import { useQueryClient } from '@tanstack/react-query';
import { DELIVERIES_LIST } from 'app/api/graphqlApiRequests/logisticService/queryKeys';
import React, { FC, useEffect } from 'react';
import { BarcodesSettings } from './BarcodesSettings';
import { BarcodesTable } from './BarcodesTable';
import { useGetBarcodesListQuery } from 'app/store/features/deliveryFormalization/DeliveryFormalization.api';
import { PageSpinner } from 'app/components/ui/Spinners/PageSpinner.styled';
import { FlexDir } from 'app/styled-components/styles';

interface BarcodesProps {
  deliveryId: string;
}

export type ShowTableColumnsArray = { id: number; index: number };

export const Barcodes: FC<BarcodesProps> = ({ deliveryId }) => {
  const { data, isLoading } = useGetBarcodesListQuery({ deliveryId });
  const queryClient = useQueryClient();
  useEffect(() => {
    return () => {
      queryClient.invalidateQueries({ queryKey: [DELIVERIES_LIST] });
    };
  }, [deliveryId, queryClient]);

  return isLoading ? (
    <FlexDir width='100%' height='100%' alignItems='center' justifyContent='center'>
      <PageSpinner />
    </FlexDir>
  ) : (
    <>
      <BarcodesSettings data={data} deliveryId={deliveryId} />
      <BarcodesTable deliveryId={deliveryId} />
    </>
  );
};
