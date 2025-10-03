'use client';
import { ShopInfoDto } from 'app/api/types/userServiceTypes';
import InfoBlockOnlyRead from 'app/components/InfoBlockOnlyRead';
import { FlexDir } from 'app/styled-components/styles';
import { useTranslations } from 'next-intl';
import { FC } from 'react';
import { ShopDescriptionWithTooltip } from '../ShopDescriptionWithTooltip';
import { Paragraph } from 'app/components/ui/Typography';
interface IShopInformBlock {
  shopInfo: ShopInfoDto | undefined;
}

const ShopInformBlock: FC<IShopInformBlock> = ({ shopInfo }) => {
  const tMain = useTranslations('main');
  const descStyle = {
    color: '#50528C',
    fontSize: 16,
  };
  return (
    <FlexDir
      width='50%'
      height='100%'
      borderRadius='16px'
      bColor='rgba(234, 234, 239, 1)'
      bgColor='#FFF'
      padding='24px'
      dir='column'>
      <FlexDir mb='10px' justifyContent='space-between'>
        <Paragraph variant='large' color='purple-800' style={{ marginBottom: '12px' }}>
          {tMain('shop_shopInformBlock_information')}
        </Paragraph>
      </FlexDir>

      <InfoBlockOnlyRead
        title={tMain('shop_shopInformBlock_name')}
        text={shopInfo?.name}
        padding='12px 20px 12px 0'
        width='100%'
        borderBottom='1px solid #eaeaef'
        height='64px'
      />

      <FlexDir dir='column'>
        <Paragraph variant='small' color='purple-600' style={{ marginTop: '12px' }}>
          {tMain('main_storeDescription')}
        </Paragraph>
        <ShopDescriptionWithTooltip
          description={!shopInfo?.description ? tMain('main_noDescription') : shopInfo?.description}
          tooltipWidth='100%'
          left='0px'
          textHeight='48px'
          top='48px'
          descStyle={descStyle}
        />
      </FlexDir>
    </FlexDir>
  );
};

export default ShopInformBlock;
