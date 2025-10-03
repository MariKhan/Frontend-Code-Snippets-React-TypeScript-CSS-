import { ShopLessInfoDto } from '@/types/userServiceTypes';
import { useQueryClient } from '@tanstack/react-query';
import { notification } from 'app/components/Notification/Notification';
import { shopPagePaths } from 'app/constants/pagePaths';
import { useSetShopActiveMutation } from 'app/store/features/shop/shop.api';
import { EmployeesLightBlueIcon } from 'app/styled-components/NewIcons.styled';
import { FlexDir } from 'app/styled-components/styles';
import { SelectShopActive, ShopCardStyled } from 'app/view/(root)/(employees)/company/shop/ShopCard/ShopCard.styled';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { FC } from 'react';
import { ShopDescriptionWithTooltip } from '../ShopDescriptionWithTooltip';
import { Heading, Paragraph } from 'app/components/ui/Typography';

export const ShopCard: FC<ShopLessInfoDto> = ({ id, name, description, employeesCount, avatarLink, isMain }) => {
  const router = useRouter();
  const tMain = useTranslations('main');
  const tCommon = useTranslations('common');
  const [setShopActive] = useSetShopActiveMutation();
  const queryClient = useQueryClient();

  return (
    <ShopCardStyled width='100%' isMain={isMain}>
      <FlexDir
        dir='column'
        padding='24px 24px 0 24px'
        cursor='pointer'
        gap='16px'
        onClick={() => router.push(`${shopPagePaths.SHOP_ID.replace(':shopId', String(id))}`)}>
        <FlexDir gap='20px' alignItems='center'>
          <Image
            src={avatarLink || ''}
            alt={tCommon('common_shopAvatarImage')}
            width={48}
            height={48}
            style={{ borderRadius: '60px' }}
          />
          <Paragraph variant='large' ellipsis color='purple-800' style={{ width: '188px' }}>
            {name}
          </Paragraph>
        </FlexDir>
        <ShopDescriptionWithTooltip description={description} />
        <FlexDir
          dir='column'
          style={{
            cursor: 'pointer',
            borderBottom: !isMain ? '1px solid #EAEAEF' : '1px solid transparent',
          }}>
          <FlexDir justifyContent='space-between' mb='16px'>
            <FlexDir gap='8px' alignItems='center'>
              <EmployeesLightBlueIcon />
              <Heading variant='h6' color='purple-600'>
                {tMain('main_employees')}
              </Heading>
            </FlexDir>
            <Paragraph variant='middle' color='purple-700'>
              {employeesCount}
            </Paragraph>
          </FlexDir>
        </FlexDir>
      </FlexDir>

      <SelectShopActive
        isMain={isMain}
        onClick={() => {
          setShopActive(id)
            .unwrap()
            .then(() => {
              queryClient.invalidateQueries({ queryKey: ['ALL_SHOPS'] });
              notification({
                type: 'info',
                message: `${tMain('main_changeShop_notify')} ${name}`,
                position: 'top-right',
              });
            });
        }}>
        <Paragraph variant='middle' color={isMain ? 'white' : 'purple-600'}>
          {isMain ? tMain('shop_shopCard_selectedShop') : tMain('shop_shopCard_selectShop')}
        </Paragraph>
      </SelectShopActive>
    </ShopCardStyled>
  );
};

export default ShopCard;
