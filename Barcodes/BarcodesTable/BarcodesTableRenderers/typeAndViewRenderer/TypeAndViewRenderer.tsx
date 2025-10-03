import { FC } from 'react';
import { FlexDir, Text } from 'app/styled-components/styles';
import AirplaneIcon from '../../../../../../../../public/static/newIcons/barcodes/Airplane.svg';
import RailroadIcon from '../../../../../../../../public/static/newIcons/barcodes/Railroad.svg';
import WaterIcon from '../../../../../../../../public/static/newIcons/barcodes/Water.svg';
import RoadIcon from '../../../../../../../../public/static/newIcons/barcodes/RoadTransport.svg';
import MultimodalIcon from '../../../../../../../../public/static/newIcons/barcodes/Multimodal.svg';
import { TMain } from 'app/global';
import { useTranslations } from 'next-intl';

type TransportType = 'AIR' | 'MULTIMODAL' | 'ROAD' | 'ROAD_EXPRESS' | 'WATER';

interface TypeAndViewRendererProps {
  transportType: TransportType;
  t?: (key: keyof TMain['main']) => string;
}

const transportTypeMappings = (t: (key: keyof TMain['main']) => string) => ({
  AIR: { title: t('InformationShipment_addDeliveryModalByAirplane'), icon: <AirplaneIcon /> },
  ROAD_EXPRESS: { title: t('main_byRoadTransportExpress'), icon: <RailroadIcon /> },
  WATER: { title: t('InformationShipment_addDeliveryModalBywater'), icon: <WaterIcon /> },
  ROAD: { title: t('InformationShipment_addDeliveryModalByRoad'), icon: <RoadIcon /> },
  MULTIMODAL: { title: t('InformationShipment_addDeliveryModalByMulti'), icon: <MultimodalIcon /> },
});

export const TypeAndViewRenderer: FC<TypeAndViewRendererProps> = ({ transportType }) => {
  const tMain = useTranslations('main');

  const { title, icon } = transportTypeMappings(tMain)[transportType] || {};

  return (
    <FlexDir padding='8px 12px' bgColor='#EFEFF2' borderRadius='32px' alignItems='center' gap='8px'>
      {icon}
      <Text color='#50528C' fontSize='12px' fontWeight={500}>
        {title}
      </Text>
    </FlexDir>
  );
};
