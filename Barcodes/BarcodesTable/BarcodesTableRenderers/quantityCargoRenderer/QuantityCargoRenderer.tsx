import { FC } from 'react';
import { Text } from 'app/styled-components/styles';

interface QuantityCargoRendererProps {
  quantityCargo?: number;
}

export const QuantityCargoRenderer: FC<QuantityCargoRendererProps> = ({ quantityCargo }) => {
  return (
    <Text color='#50528C' fontSize='14px'>
      {quantityCargo}
    </Text>
  );
};
