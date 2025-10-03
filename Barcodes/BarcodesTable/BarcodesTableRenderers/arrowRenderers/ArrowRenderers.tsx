import { FC } from 'react';
import { FlexDir } from 'app/styled-components/styles';
import ArrowCircleRightIcon from '../../../../../../../../public/static/newIcons/barcodes/ArrowCircleRight.svg';
import { Maybe } from 'graphql/jsutils/Maybe';
import { logisticsPagePaths } from 'app/constants/pagePaths';
import { useRouter } from 'next/navigation';

interface ProductCompositionRenderersProps {
  cargoPlaceNum: Maybe<number>;
  deliveryId: string;
}

export const ArrowRenderers: FC<ProductCompositionRenderersProps> = ({ deliveryId, cargoPlaceNum }) => {
  const { push } = useRouter();
  const handleArrowClick = () => {
    push(
      logisticsPagePaths.DETALIZATION_CARGO_INFO.replace(':deliveryId', deliveryId).replace(
        ':cargoId',
        String(cargoPlaceNum),
      ),
    );
  };

  return (
    <FlexDir
      width='100%'
      height='100%'
      alignItems='center'
      justifyContent='center'
      cursor='pointer'
      onClick={handleArrowClick}>
      <ArrowCircleRightIcon />
    </FlexDir>
  );
};
