import { FC } from 'react';
import { Text } from 'app/styled-components/styles';
import { Maybe } from 'graphql/jsutils/Maybe';
import { useTranslations } from 'next-intl';

interface TransportationPlaceRendererProps {
  cargoPlaceNum: Maybe<string>;
}

export const TransportationPlaceRenderer: FC<TransportationPlaceRendererProps> = ({ cargoPlaceNum }) => {
  const tMain = useTranslations('main');

  return (
    <Text color='#50528C' fontSize='14px'>
      {cargoPlaceNum} {tMain('main_place')}
    </Text>
  );
};
