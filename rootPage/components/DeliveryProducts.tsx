import AwaitingAssembly from '@/icons/rootPage/AwaitingAssembly.svg';
import { logisticsPagePaths } from 'app/constants/pagePaths';
import { ArrowRight24BlueIcon } from 'app/styled-components/NewIcons.styled';
import { FlexDir, Text } from 'app/styled-components/styles';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { DeliveryWidgetDto } from '@/types/DeliveryAndSupply';

export const DeliveryProducts = ({ data }: { data?: DeliveryWidgetDto }) => {
  const tMain = useTranslations('main');
  const router = useRouter();
  const dataForDelivery = [
    { id: 1, title: tMain('main_awaitingAssembly'), value: data?.new, icon: <AwaitingAssembly /> },
    { id: 2, title: tMain('main_awaitingShipment'), value: data?.onWay, icon: <AwaitingAssembly /> },
    { id: 3, title: tMain('main_deliverable'), value: data?.sale, icon: <AwaitingAssembly /> },
  ];
  return (
    <FlexDir
      dir='column'
      gap='20px'
      style={{ flex: '1 1 calc(33.3% - 20px)' }}
      padding='20px'
      bgColor='#fff'
      borderRadius='24px'>
      <FlexDir
        gap='8px'
        alignItems='center'
        style={{ cursor: 'pointer' }}
        onClick={() => router.push(logisticsPagePaths.DELIVERIES_LIST)}>
        <Text lineHeight='24px' fontSize='20px' fontWeight={500} color='#1E2057'>
          {tMain('main_deliveryOfProducts')}
        </Text>
        <ArrowRight24BlueIcon />
      </FlexDir>
      <FlexDir gap='8px' dir='column'>
        {dataForDelivery.map(item => (
          <FlexDir
            key={item.id}
            justifyContent='space-between'
            bgColor='rgba(241, 241, 246, 0.6)'
            padding='12px'
            borderRadius='12px'
            gap='8px'>
            <FlexDir width='20px' height='20px' justifyContent='center' alignItems='center'>
              {item.icon}
            </FlexDir>
            <Text lineHeight='20px' fontSize='14px' fontWeight={500} color='#50528C' style={{ flex: '1' }}>
              {item.title}
            </Text>
            <FlexDir padding='2px 6px' bgColor='#7F80AA' borderRadius='20px'>
              <Text lineHeight='16px' fontSize='12px' fontWeight={500} color='#fff'>
                {item.value ?? 0}
              </Text>
            </FlexDir>
          </FlexDir>
        ))}
      </FlexDir>
    </FlexDir>
  );
};
