import { FC } from 'react';
import { TDeliveries, TMain } from 'app/global';
import PurchaseOrderIcon from '@/icons/deliveriesList/PurchaseOrder.svg';
import BarcodeIcon from '@/icons/deliveriesList/Barcode.svg';
import AddingDocumentIcon from '@/icons/deliveriesList/AddingDocument.svg';
import SendingDeliveryIcon from '@/icons/deliveriesList/SendingDelivery.svg';
import SendingDocumentIcon from '@/icons/deliveriesList/SendingDocuments.svg';
import DoneIcon from '@/icons/deliveriesList/Done.svg';
import { FlexDir, Text } from 'app/styled-components/styles';
import { useTranslations } from 'next-intl';

interface DrawerBodyComponentProps {}

const items = (t: (key: keyof TDeliveries['deliveriesList'] | keyof TMain['main']) => string) => [
  {
    id: 1,
    title: t('deliveryFormalization_stepperPurchaseOrder'),
    desc: t('deliveries_purchaseOrderDesc'),
    icon: <PurchaseOrderIcon />,
    subDesc: t('products_addingProduct'),
    required: true,
  },
  {
    id: 2,
    title: t('deliveries_barcodesSticker'),
    desc: t('deliveries_barcodesStickerDesc'),
    icon: <BarcodeIcon />,
    required: true,
  },
  {
    id: 3,
    title: t('deliveries_addingDocuments'),
    desc: t('deliveries_addingDocumentsDesc'),
    icon: <AddingDocumentIcon />,
    required: false,
  },
  {
    id: 4,
    title: t('deliveries_sendingDelivery'),
    desc: t('deliveries_sendingDeliveryDesc'),
    icon: <SendingDeliveryIcon />,
    required: true,
  },
  {
    id: 5,
    title: t('deliveries_sendingDocuments'),
    desc: t('deliveries_sendingDocumentsDesc'),
    icon: <SendingDocumentIcon />,
    required: false,
  },
];
export const DrawerBodyComponent: FC<DrawerBodyComponentProps> = () => {
  const tDeliveries = useTranslations('deliveriesList');
  return (
    <FlexDir dir='column' gap='16px'>
      {items(tDeliveries).map(m => (
        <FlexDir padding='16px' key={m.id} borderRadius='16px' bgColor='#F7F7FA' dir='column' gap='8px'>
          <FlexDir gap='4px'>
            <FlexDir bgColor='#50528C' borderRadius='4px' padding='1px 4px'>
              <Text color='#FFFFFF' fontSize='12px' fontWeight={500}>
                {tDeliveries('deliveries_stage')} {m.id}
              </Text>
            </FlexDir>
            <FlexDir bgColor='#46BC44' borderRadius='4px' padding='1px 4px' gap='4px' alignItems='center'>
              <Text color='#FFFFFF' fontSize='12px' fontWeight={500}>
                {tDeliveries('deliveries_stage')}
              </Text>
              <DoneIcon />
            </FlexDir>
            {!m.required && (
              <Text color='#7F80AA' fontSize='12px'>
                {tDeliveries('deliveries_unnecessaryItem')}
              </Text>
            )}
          </FlexDir>
          <FlexDir width='100%' justifyContent='space-between' alignItems='center'>
            <FlexDir dir='column' gap='8px'>
              <Text color='#50528C' fontSize='17px' fontWeight={500}>
                {m.title}
              </Text>
              <Text mr='4px' color='#7F80AA' fontSize='12px' fontWeight={500}>
                {m.desc}
                <span style={{ color: '#FD6E08', fontSize: '12px', fontWeight: 500 }}>{m.subDesc}</span>
              </Text>
            </FlexDir>
            <FlexDir>{m.icon}</FlexDir>
          </FlexDir>
        </FlexDir>
      ))}
    </FlexDir>
  );
};
