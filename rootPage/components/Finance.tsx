import { BalanceOnPeriodResponseDto } from '@/types/FinanceTypes';
import { financePagePaths } from 'app/constants/pagePaths';
import { ArrowRight24BlueIcon } from 'app/styled-components/NewIcons.styled';
import { FlexDir, Text } from 'app/styled-components/styles';
import { toLocaleTimeFormat } from 'app/utils/timeFormatted';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';

export const Finance = ({ data }: { data?: BalanceOnPeriodResponseDto }) => {
  const tMain = useTranslations('main');
  const router = useRouter();
  return (
    <FlexDir
      dir='column'
      gap='18px'
      style={{ flex: '1 1 calc(33.3% - 20px)' }}
      padding='20px'
      bgColor='#fff'
      borderRadius='24px'>
      <FlexDir justifyContent='space-between' alignItems='center'>
        <FlexDir
          gap='8px'
          alignItems='center'
          style={{ cursor: 'pointer' }}
          onClick={() => router.push(financePagePaths.BALANCE)}>
          <Text lineHeight='24px' fontSize='20px' fontWeight={500} color='#1E2057'>
            {tMain('main_finance')}
          </Text>
          <ArrowRight24BlueIcon />
        </FlexDir>
        {data?.startDate && data?.endDate && (
          <Text fontSize='14px' color='#7F80AA' lineHeight='20px' fontWeight={500}>
            {toLocaleTimeFormat(data?.endDate)} - {toLocaleTimeFormat(data?.startDate)}
          </Text>
        )}
      </FlexDir>
      <FlexDir gap='8px' dir='column'>
        <FlexDir justifyContent='space-between' bgColor='#F7F7FA' padding='23.5px 16px' borderRadius='12px'>
          <Text lineHeight='24px' fontSize='17px' fontWeight={500} color='#7F80AA'>
            {tMain('main_balance')}
          </Text>
          <Text lineHeight='24px' fontSize='20px' fontWeight={500} color='#1E2057'>
            {data?.balance ?? '00,00'} ¥
          </Text>
        </FlexDir>
        <FlexDir justifyContent='space-between' bgColor='#F7F7FA' padding='23.5px 16px' borderRadius='12px'>
          <Text lineHeight='24px' fontSize='17px' fontWeight={500} color='#7F80AA'>
            {tMain('main_debts')}
          </Text>
          <Text lineHeight='24px' fontSize='20px' fontWeight={500} color='#1E2057'>
            {data?.debt ?? '00,00'} ¥
          </Text>
        </FlexDir>
      </FlexDir>
    </FlexDir>
  );
};
