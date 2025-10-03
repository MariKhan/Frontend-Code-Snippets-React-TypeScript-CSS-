import { FC } from 'react';
import { FlexDir, Text } from 'app/styled-components/styles';
import { useTranslations } from 'next-intl';

interface DimensionsRendererProps {
  quantityCards?: number;
  quantityProducts?: number;
}

export const QuantityRenderer: FC<DimensionsRendererProps> = ({ quantityCards, quantityProducts }) => {
  const tMain = useTranslations('tableColumnNames');
  const tDeliverySending = useTranslations('deliverySending');

  return (
    <FlexDir dir='column' width='100%'>
      <FlexDir gap='4px'>
        <Text color='#7F80AA' fontSize='14px'>
          {tDeliverySending('deliverySending_quantityCards')}:
        </Text>
        <Text color='#50528C' fontSize='14px'>
          {quantityCards}
        </Text>
      </FlexDir>
      <FlexDir gap='4px'>
        <Text color='#7F80AA' fontSize='14px'>
          {tMain('table_quantityOfProducts')}:
        </Text>
        <Text color='#50528C' fontSize='14px'>
          {quantityProducts}
        </Text>
      </FlexDir>
    </FlexDir>
  );
};
