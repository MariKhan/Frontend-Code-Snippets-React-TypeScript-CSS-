import { FC, useState } from 'react';
import { FlexDir, Text } from 'app/styled-components/styles';
import { Drawer } from 'app/components/Drawer';
import { useTranslations } from 'next-intl';
import { DrawerBodyComponent } from './DrawerBodyComponent';

interface DeliveryNumberRendererProps {
  id: number;
}

export const DeliveryNumberRenderer: FC<DeliveryNumberRendererProps> = ({ id }) => {
  const [openDrawer, setOpenDrawer] = useState(false);
  const tDeliveries = useTranslations('deliveriesList');
  const onCloseDrawerHandler = () => {
    setOpenDrawer(p => !p);
  };
  return (
    <FlexDir width='100%' style={{ cursor: 'pointer' }}>
      <FlexDir width='100%' onClick={onCloseDrawerHandler}>
        <Text color='#FD6E08' fontSize='14px'>
          {id}
        </Text>
      </FlexDir>
      <Drawer
        width='500px'
        orientation='right'
        slots={{
          headerSlot: (
            <Text fontSize='17px' color='#1E2057' fontWeight={500}>
              {tDeliveries('deliveries_deliveryNumber', { number: `№${id}` })}
            </Text>
          ),
          bodySlot: <DrawerBodyComponent />,
        }}
        open={openDrawer}
        onClose={onCloseDrawerHandler}
      />
    </FlexDir>
  );
};
