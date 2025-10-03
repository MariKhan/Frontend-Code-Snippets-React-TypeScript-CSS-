import { LoupeOrange100Icon } from 'app/styled-components/NewIcons.styled';
import { FlexDir, Text } from 'app/styled-components/styles';
import { useTranslations } from 'next-intl';

export const NoSearchContent = () => {
  const tCommon = useTranslations('common');
  return (
    <FlexDir
      dir='column'
      bgColor='#fff'
      gap='32px'
      borderRadius='16px'
      alignItems='center'
      justifyContent='center'
      height='100%'>
      <FlexDir>
        <LoupeOrange100Icon />
      </FlexDir>
      <FlexDir dir='column' gap='12px' style={{ textAlign: 'center' }}>
        <Text color='#1E2057' fontSize='24px' fontWeight={500}>
          {tCommon('common_nothingWasFound')}
        </Text>
      </FlexDir>
    </FlexDir>
  );
};
