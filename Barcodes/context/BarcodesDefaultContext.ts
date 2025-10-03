import { createContext, Dispatch, SetStateAction } from 'react';
import { BarcodeDto } from 'app/api/types/DeliveryAndSupply';

export type BarcodesDefaultContext = {
  activeTab: number;
  setActiveTab: Dispatch<SetStateAction<number>>;
  setSearchValue: Dispatch<SetStateAction<string>>;
  searchValue: string;
  glued: BarcodeDto[];
  setGlued: Dispatch<SetStateAction<BarcodeDto[]>>;
  usedBarcodes: { [key: number]: boolean };
  setUsedBarcodes: Dispatch<SetStateAction<{ [key: number]: boolean }>>;
  cargoPlaceNumber: string;
  setCargoPlaceNumber: Dispatch<SetStateAction<string>>;
  deliveryId: string;
  setDeliveryId: Dispatch<SetStateAction<string>>;
  setRowsCount: Dispatch<SetStateAction<{ label: string; value: string }>>;
  rowsCount: { label: string; value: string };
};

export const BarcodesDefaultCtx = createContext<BarcodesDefaultContext>({
  activeTab: 0,
  setActiveTab: () => {},
  setSearchValue: () => {},
  searchValue: '',
  glued: [],
  setGlued: () => {},
  usedBarcodes: {},
  setUsedBarcodes: () => {},
  cargoPlaceNumber: '',
  setCargoPlaceNumber: () => {},
  deliveryId: '',
  setDeliveryId: () => {},
  rowsCount: { label: '10', value: '10' },
  setRowsCount: () => {},
});

export const BarcodesCtx = BarcodesDefaultCtx.Provider;
