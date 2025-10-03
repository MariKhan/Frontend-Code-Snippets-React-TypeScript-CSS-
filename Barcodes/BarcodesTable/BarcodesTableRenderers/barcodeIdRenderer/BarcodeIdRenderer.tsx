import { FC } from 'react';
import { Text } from 'app/styled-components/styles';

interface QuantityCargoRendererProps {
  barcodeSerial: string;
}

export const BarcodeIdRenderer: FC<QuantityCargoRendererProps> = ({ barcodeSerial }) => {
  return (
    <Text color='#50528C' fontSize='14px'>
      {barcodeSerial}
    </Text>
  );
};
