'use client';
import { BarcodesContext } from 'app/view/(root)/(logistics)/Barcodes/context/BarcodesContext';
import { Barcodes } from 'app/view/(root)/(logistics)/Barcodes/Barcodes';

export const BarcodesPageComponent = ({ deliveryId }: { deliveryId: string }) => {
  return (
    <BarcodesContext deliveryId={deliveryId}>
      <Barcodes deliveryId={deliveryId} />
    </BarcodesContext>
  );
};
