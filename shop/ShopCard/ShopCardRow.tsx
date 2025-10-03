import { Heading, Paragraph } from 'app/components/ui/Typography';
import { shopPagePaths } from 'app/constants/pagePaths';
import { useSetShopActiveMutation } from 'app/store/features/shop/shop.api';
import { DataUpdateLightBlueIcon, EmployeesLightBlueIcon } from 'app/styled-components/NewIcons.styled';
import { FlexDir } from 'app/styled-components/styles';
import { IShopCard } from 'app/utils/interfaces';
import { SelectShopRowActive, ShopCardStyled } from 'app/view/(root)/(employees)/company/shop/ShopCard/ShopCard.styled';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { FC } from 'react';

export const ShopCardRow: FC<IShopCard> = ({ id, name, description, employeesCount, category, avatarLink, isMain }) => {
  const router = useRouter();
  const tMain = useTranslations('main');
  const tCommon = useTranslations('common');
  const [setShopActive] = useSetShopActiveMutation();
  return (
    <ShopCardStyled dir='row' width='100%' isMain={isMain}>
      <FlexDir padding='20px' style={{ borderRight: '1px solid #EAEAEF' }} width='50%'>
        <FlexDir
          gap='20px'
          style={{ cursor: 'pointer' }}
          onClick={() => router.push(`${shopPagePaths.SHOP_ID.replace(':shopId', String(id))}`)}>
          <Image
            src={avatarLink || ''}
            alt={tCommon('common_shopAvatarImage')}
            width={48}
            height={48}
            style={{ borderRadius: '60px' }}
          />

          <FlexDir dir='column'>
            <Paragraph variant='large' ellipsis color='purple-800'>
              {name}
            </Paragraph>
            <Paragraph variant='middle' ellipsis color='purple-600' style={{ opacity: !description ? '0.5' : '' }}>
              {!description ? tMain('main_noDescription') : description}
            </Paragraph>
          </FlexDir>
        </FlexDir>
      </FlexDir>

      <FlexDir padding='20px 0 20px 0' width='50%'>
        <FlexDir
          padding='0 32px'
          dir='column'
          style={{ borderRight: '1px solid #EAEAEF', paddingRight: '32px' }}
          width='50%'>
          <Heading variant='h6' ellipsis color='purple-600' style={{ width: '135px' }}>
            {tMain('main_employees')}
          </Heading>
          <FlexDir gap='8px' alignItems='center'>
            <EmployeesLightBlueIcon />
            <Paragraph variant='middle' color='purple-700'>
              {employeesCount}
            </Paragraph>
          </FlexDir>
        </FlexDir>

        <FlexDir
          padding='0 32px'
          dir='column'
          style={{ borderRight: '1px solid #EAEAEF', paddingRight: '32px' }}
          width='50%'>
          <Heading variant='h6' ellipsis color='purple-600' style={{ width: '135px' }}>
            {tCommon('common_category')}
          </Heading>
          <FlexDir gap='8px' alignItems='center'>
            <DataUpdateLightBlueIcon />
            <Paragraph variant='middle' color='purple-700'>
              {category}
            </Paragraph>
          </FlexDir>
        </FlexDir>
      </FlexDir>
      <SelectShopRowActive
        isMain={isMain}
        padding='0 24px '
        width='200px'
        gap='16px'
        onClick={() => setShopActive(id)}
        style={{ cursor: 'pointer' }}>
        <Paragraph variant='middle' color={isMain ? 'white' : 'purple-700'}>
          {isMain ? tMain('shop_shopCard_selectedShop') : tMain('shop_shopCard_selectShop')}
        </Paragraph>
      </SelectShopRowActive>
    </ShopCardStyled>
  );
};

export default ShopCardRow;
