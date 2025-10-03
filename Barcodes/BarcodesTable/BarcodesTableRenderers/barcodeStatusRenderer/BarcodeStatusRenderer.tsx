import { FC } from 'react';
import { FlexDir, Text } from 'app/styled-components/styles';
import { Maybe } from 'graphql/jsutils/Maybe';
import { useTranslations } from 'next-intl';

interface BarcodeStatusRendererProps {
  isUsed: Maybe<boolean>;
}

export const BarcodeStatusRenderer: FC<BarcodeStatusRendererProps> = ({ isUsed }) => {
  const tMain = useTranslations('main');

  return (
    <FlexDir padding='8px 12px' bgColor={isUsed ? '#E8F7E8' : '#EFEFF2'} borderRadius='32px'>
      <Text color={isUsed ? '#46BC44' : '#50528C'} fontSize='12px' fontWeight={500}>
        {isUsed ? tMain('main_glued') : tMain('main_notGlued')}
      </Text>
    </FlexDir>
  );
};
