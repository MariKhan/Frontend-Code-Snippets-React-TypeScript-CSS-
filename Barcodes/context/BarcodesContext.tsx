import { FC, ReactNode, useState } from 'react';
import { BarcodesCtx } from './BarcodesDefaultContext';
import { BarcodeDto } from '../../../../../api/types/DeliveryAndSupply';

type IBarcodesContext = {
  children?: ReactNode;
  deliveryId: string;
};

export const BarcodesContext: FC<IBarcodesContext> = ({ children, deliveryId }) => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [searchValue, setSearchValue] = useState<string>('');
  const [glued, setGlued] = useState<BarcodeDto[]>([]);
  const [usedBarcodes, setUsedBarcodes] = useState<{ [key: number]: boolean }>({});
  const [cargoPlaceNumber, setCargoPlaceNumber] = useState<string>('');
  const [deliveryIdState, setDeliveryId] = useState<string>(deliveryId);
  const [rowsCount, setRowsCount] = useState<{ label: string; value: string }>({ label: '10', value: '10' });

  return (
    <BarcodesCtx
      value={{
        activeTab,
        setActiveTab,
        setSearchValue,
        searchValue,
        glued,
        setGlued,
        usedBarcodes,
        setUsedBarcodes,
        cargoPlaceNumber,
        setCargoPlaceNumber,
        deliveryId: deliveryIdState,
        setDeliveryId,
        setRowsCount,
        rowsCount,
      }}>
      {children}
    </BarcodesCtx>
  );
};
