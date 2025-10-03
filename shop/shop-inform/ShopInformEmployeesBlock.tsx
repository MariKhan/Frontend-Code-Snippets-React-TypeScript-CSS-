'use client';
import { CustomLink } from 'app/components/ui';
import StatusLabel from 'app/components/ui/StatusLabel';
import { companyEmployeesPagePaths } from 'app/constants/pagePaths';
import { useTypedSelector } from 'app/hooks/redux';
import { useGetAllShopEmployeesQuery, useGetShopsQuery } from 'app/store/features/shop/shop.api';
import { ArrowRight24Icon, PlusOrangeIcon, UserCircle16Icon } from 'app/styled-components/NewIcons.styled';
import { FlexDir, ScrollContent } from 'app/styled-components/styles';
import ShopAddAdminsForm from 'app/view/(root)/(employees)/company/CompanyRegister/add-admins-forms/shop-add-admins-form/ShopAddAdminsForm';
import { ShopEmployeesWrapper } from 'app/view/(root)/(employees)/company/shop/shop-inform/ShopInform.styled';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { FC, useState } from 'react';
import Avatar from '../../../../../../../public/static/newIcons/AvatarClock.svg';
import { Dialog, Skeleton } from '@mui/material';
import Loupe64Icon from '@/icons/shop/Loupe64.svg';
import { Button } from 'app/components/ui/NewButton';
import { Heading, Paragraph } from 'app/components/ui/Typography';

interface IShopInformEmployeesBlock {
  shopId: number;
}

const ShopInformEmployeesBlock: FC<IShopInformEmployeesBlock> = ({ shopId }) => {
  const tMain = useTranslations('main');
  const tCommon = useTranslations('common');

  const [isSuccessFullSendInvitation, setIsSuccessFullSendInvitation] = useState(false);

  const mainCompanyId = useTypedSelector(state => state.profileReducer?.userInfo?.mainCompanyId);

  const {
    data: shopEmployees,
    refetch: refetchAllShopEmployees,
    isLoading,
  } = useGetAllShopEmployeesQuery(shopId, {
    skip: !shopId,
  });
  const { data: companyShops = [] } = useGetShopsQuery('', {
    skip: !mainCompanyId,
  });

  const roleColors = {
    ACCEPTED: '#FD6E08',
    EXPECTATION: '#46BC44',
  };
  const [openModal, setOpenModal] = useState(false);

  const toggleModal = () => {
    setOpenModal(p => !p);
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
        <Paragraph variant='large' color='purple-800'>
          {tMain('main_employees')}
        </Paragraph>
        {shopEmployees?.totalElements ? (
          <CustomLink
            fontSize='12px'
            lineHeight='16px'
            href={`${companyEmployeesPagePaths.SHOP_EMPLOYEES}?shopId=${shopId}`}
            style={{ display: 'flex', gap: '17px', alignItems: 'center' }}>
            {tMain('shop_shopInformEmployeesBlock_seeAll')}
            <ArrowRight24Icon />
          </CustomLink>
        ) : null}
      </FlexDir>
      {isLoading ? (
        <Skeleton sx={{ height: '100%', borderRadius: '16px' }} variant='rounded' />
      ) : shopEmployees?.totalElements ? (
        <ScrollContent height='100%'>
          {shopEmployees?.content?.map(employees => (
            <ShopEmployeesWrapper key={employees.id}>
              <FlexDir gap='8px' alignItems='center'>
                {employees.avatarLink ? (
                  <Image
                    src={employees.avatarLink}
                    alt='Avatar'
                    width={36}
                    height={36}
                    style={{ borderRadius: '60px' }}
                  />
                ) : (
                  <Avatar style={{ width: '36px', height: '36px' }} />
                )}
                <Paragraph variant='middle' color={employees.status === 'ACCEPTED' ? 'purple-800' : 'purple-600'}>
                  {employees.firstName && employees.lastName
                    ? `${employees.firstName} ${employees.lastName}`
                    : tMain('company_companyCard_N/A')}
                </Paragraph>
              </FlexDir>
              <StatusLabel
                icon={<UserCircle16Icon />}
                titleLabel={employees.roleName}
                bgColor={employees.status ? roleColors[employees.status] : ''}
                textColor='#FFF'
              />
            </ShopEmployeesWrapper>
          ))}
        </ScrollContent>
      ) : (
        <FlexDir alignItems='center' padding='78px 20px 20px 20px' height='100%' width='100%' dir='column'>
          <Loupe64Icon />
          <FlexDir dir='column' alignItems='center'>
            <Heading variant='h4' color='purple-800' style={{ marginBottom: '12px', paddingTop: '20px' }}>
              {tCommon('common_nothingWasFound')}
            </Heading>
            <Paragraph
              variant='large'
              color='purple-700'
              style={{ opacity: 0.6, marginBottom: '24px', textAlign: 'center' }}>
              {tMain('main_youDontHaveAnyEmployees')}
            </Paragraph>

            <FlexDir onClick={toggleModal} alignItems='flex-start'>
              <Button variant='secondary' size='medium'>
                {tMain('shop_profileCreateShopNotAdmins_addEmployees')}
              </Button>
            </FlexDir>
          </FlexDir>
          <Dialog
            open={openModal}
            onClose={toggleModal}
            PaperProps={{
              sx: {
                maxWidth: '964px',
                height: '488px',
                width: '964px',
                borderRadius: '40px',
                padding: '40px',
              },
            }}>
            <ShopAddAdminsForm
              toggleModal={toggleModal}
              companyShops={companyShops}
              mainCompanyId={mainCompanyId}
              mainShopId={shopId}
              setIsSuccessFullSendInvitation={setIsSuccessFullSendInvitation}
              refetchAllShopEmployees={refetchAllShopEmployees}
              isButtonConfirm
            />
          </Dialog>
        </FlexDir>
      )}
    </FlexDir>
  );
};

export default ShopInformEmployeesBlock;

{
  /* <FlexDir
      dir='column'
      padding='132px 20px 20px 20px'
      width='50%'
      bLeft={true}
      bColor='#EAEAEF'
      justifyContent='space-between'>
      <FlexDir dir='column' alignItems='center'>
        <Loupe64Icon />
        <Text fontSize='20px' lineHeight='24px' fontWeight={500} color='#1E2057' mb='12px' pt='20px'>
          {tMain('common_nothingWasFound')}
        </Text>
        <Text fontSize='16px' lineHeight='24px' fontWeight={500} color='#50528C99' textAlign='center'>
          {tMain('main_youDontHaveAnyEmployees')}
        </Text>
      </FlexDir>
    </FlexDir> */
}
