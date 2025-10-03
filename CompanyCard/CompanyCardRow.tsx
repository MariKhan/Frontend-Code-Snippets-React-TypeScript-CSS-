'use client';
import { Dialog } from '@mui/material';
import { notification } from 'app/components/Notification/Notification';
import { Tooltip } from 'app/components/ui/Tooltip';
import { settingsPagePaths } from 'app/constants/pagePaths';
import { useSetCompanyActiveMutation } from 'app/store/features/company/company.api';
import {
  AdminsLightBlue16Icon,
  BagLightBlueIcon,
  CompaniesLightBlue16Icon,
  LockGrayIcon,
  PlusIcon,
  ProfileWhiteIcon,
  UnlockGreenIcon,
} from 'app/styled-components/NewIcons.styled';
import { FlexDir, Text } from 'app/styled-components/styles';
import { companyCardRole } from 'app/utils/constants';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { FC, useState } from 'react';
import User from '../../../../../../public/static/images/User.png';
import { CompanyAddAdminsModal } from './CompanyAddAdminsModal';
import { Avatar, AvatarGroup, CompanyCardStyled, SelectCompanyActive } from './CompanyCard.styled';
import { CompanyLessInfoDto } from 'app/api/types/userServiceTypes';

export const CompanyCardRow: FC<CompanyLessInfoDto & { viewList: string }> = ({
  companyId,
  name,
  englishName,
  avatarLink,
  type,
  isMain,
  role,
  shopCount,
  admins,
  viewList,
}) => {
  const router = useRouter();
  const tMain = useTranslations('main');
  const tCommon = useTranslations('common');
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [setCompanyActive] = useSetCompanyActiveMutation();

  const findCurrentRole = companyCardRole(tMain, tCommon)?.find(c => c.role.toLowerCase() === role.toLowerCase());

  const handleAddAdmins = () => {
    if (isMain === true) {
      router.push(settingsPagePaths.COMPANY_EMPLOYEES);
    } else {
      setOpenModal(true);
    }
  };

  const switchingCompany = () => {
    if (!companyId) return;
    setCompanyActive(companyId)
      .then(() => {
        router.push(settingsPagePaths.COMPANY_EMPLOYEES);
      })
      .catch(error => {
        console.error('Ошибка при переключении компании:', error);
      });
  };

  return (
    <>
      <CompanyCardStyled isMain={isMain} viewList={viewList}>
        <FlexDir
          padding='20px 32px 20px 20px'
          style={{ borderRight: '1px solid  #EAEAEF', flex: '1', maxWidth: '50%', cursor: 'pointer' }}
          onClick={() =>
            role.toUpperCase() !== 'STAFF'
              ? router.push(`${settingsPagePaths.COMPANY_ID.replace(':companyId', String(companyId))}`)
              : {}
          }>
          <FlexDir>
            <Image
              src={avatarLink || User}
              alt={tCommon('common_companyAvatarImage')}
              width={52}
              height={52}
              style={{ borderRadius: '60px' }}
            />

            <FlexDir>
              {role.toUpperCase() === 'STAFF' ? (
                <Tooltip title={tMain('company_companyCard_editingViewingNotAvailable')}>
                  <LockGrayIcon style={{ top: '-4px', right: '-4px' }} />
                </Tooltip>
              ) : (
                <UnlockGreenIcon style={{ top: '-4px', right: '-6px' }} />
              )}
            </FlexDir>
          </FlexDir>

          <FlexDir dir='row' justifyContent='space-between' style={{ flex: '1' }}>
            <FlexDir dir='column' width='140px'>
              <Text fontSize='17px' fontWeight={500} lineHeight='24px' color='#1E2057' ellipsis>
                {name}
              </Text>
              {type !== 'CUSTOMER' && (
                <Text fontSize='14px' fontWeight={500} lineHeight='24px' color='#7F80AA' ellipsis>
                  {englishName}
                </Text>
              )}
            </FlexDir>

            {findCurrentRole && (
              <FlexDir
                bgColor={findCurrentRole?.bgColor}
                borderRadius='28px'
                padding='4px 10px 4px 4px '
                gap='4px'
                height='24px'
                alignItems='center'>
                <ProfileWhiteIcon />
                <Text fontSize='12px' fontWeight={500} lineHeight='16px' color='#fff'>
                  {findCurrentRole?.label}
                </Text>
              </FlexDir>
            )}
          </FlexDir>
        </FlexDir>

        <FlexDir
          padding='20px 16px'
          gap='16px'
          alignItems='center'
          style={{
            borderRight: !isMain ? '1px solid #EAEAEF' : '1px solid transparent',
            flex: '1',
            maxWidth: 'calc(50%-200px)',
          }}>
          <FlexDir dir='column' style={{ minWidth: '100px', flex: '1' }}>
            <Text fontSize='14px' fontWeight={500} lineHeight='24px' color='#7F80AA'>
              {tCommon('common_companyType')}
            </Text>
            <FlexDir gap='8px' alignItems='center'>
              <CompaniesLightBlue16Icon />
              <Text fontSize='14px' fontWeight={500} lineHeight='24px' color='#50528C'>
                {type === 'CUSTOMER' ? tMain('main_customer') : tCommon('common_company')}
              </Text>
            </FlexDir>
          </FlexDir>
          <div style={{ height: '100%', width: '1px', background: '#EAEAEF' }} />
          <FlexDir dir='column' style={{ minWidth: '100px', flex: '1' }}>
            <Text fontSize='14px' fontWeight={500} lineHeight='24px' color='#7F80AA'>
              {tCommon('common_stores')}
            </Text>
            <FlexDir gap='8px' alignItems='center'>
              <BagLightBlueIcon />
              <Text fontSize='14px' fontWeight={500} lineHeight='24px' color='#50528C'>
                {shopCount}
              </Text>
            </FlexDir>
          </FlexDir>
          <div style={{ height: '100%', width: '1px', background: '#EAEAEF' }} />
          <FlexDir dir='column' style={{ minWidth: '100px', flex: '1' }}>
            <Text fontSize='14px' fontWeight={500} lineHeight='24px' color='#7F80AA'>
              {tMain('company_companyCard_admins')}
            </Text>

            <FlexDir gap='8px' alignItems='center' height='24px'>
              <AdminsLightBlue16Icon />
              {role?.toLowerCase() === 'staff' ? (
                <Text fontSize='14px' fontWeight={500} lineHeight='24px' color='#50528C'>
                  {tMain('company_companyCard_N/A')}
                </Text>
              ) : (
                <>
                  <FlexDir>
                    {admins?.adminList?.length === 0 && (
                      <FlexDir
                        justifyContent='center'
                        alignItems='center'
                        width='24px'
                        height='24px'
                        borderRadius='30px'
                        border='2px solid #FFF'
                        bgColor='#F1F1F6'
                        onClick={handleAddAdmins}
                        style={{ cursor: 'pointer' }}>
                        <PlusIcon />
                      </FlexDir>
                    )}
                    {admins?.adminList?.length === 1 &&
                      admins?.adminList?.map(({ id, avatarLink }) => (
                        <Image
                          key={id}
                          src={avatarLink || ''}
                          alt={tCommon('common_companyAvatarImage')}
                          width={24}
                          height={24}
                          style={{ borderRadius: '60px' }}
                        />
                      ))}

                    <AvatarGroup>
                      {admins?.adminList?.length > 1 &&
                        admins?.adminList?.map(({ id, avatarLink }) => (
                          <Avatar key={id} hasRemainQuantity={admins?.remainQuantity > 0}>
                            <Image
                              src={avatarLink || ''}
                              alt={tCommon('common_companyAvatarImage')}
                              width={24}
                              height={24}
                              style={{ borderRadius: '30px', border: '2px solid #fff' }}
                            />
                          </Avatar>
                        ))}

                      {admins?.remainQuantity > 0 && (
                        <FlexDir
                          justifyContent='center'
                          alignItems='center'
                          borderRadius='30px'
                          width='24px'
                          height='24px'
                          bgColor='#7F80AA'
                          border='2px solid #fff'
                          style={{ zIndex: '5' }}>
                          <Text color='#fff' fontSize='12px' fontWeight={500} lineHeight='20px'>
                            +{admins?.remainQuantity}
                          </Text>
                        </FlexDir>
                      )}
                    </AvatarGroup>
                  </FlexDir>
                </>
              )}
            </FlexDir>
          </FlexDir>
        </FlexDir>

        <SelectCompanyActive
          isMain={isMain}
          viewList={viewList}
          onClick={() => {
            if (isMain) {
              role.toUpperCase() !== 'STAFF'
                ? router.push(`${settingsPagePaths.COMPANY_ID.replace(':companyId', String(companyId))}`)
                : {};
            } else
              setCompanyActive(companyId)
                .unwrap()
                .then(() =>
                  notification({
                    type: 'info',
                    message: `${tMain('main_changeCompany_notify')} ${name}`,
                    position: 'top-right',
                  }),
                );
          }}>
          <Text fontSize='14px' fontWeight={500} lineHeight='24px' color={isMain ? '#fff' : '#7F80AA'}>
            {isMain ? tMain('purchaseOrder_seeMore') : tMain('company_companyCard_selectCompany')}
          </Text>
        </SelectCompanyActive>
      </CompanyCardStyled>

      <Dialog
        open={openModal}
        onClose={() => setOpenModal(p => !p)}
        PaperProps={{
          sx: {
            maxWidth: '584px',
            width: '584px',
            borderRadius: '40px',
            padding: '40px',
          },
        }}>
        <CompanyAddAdminsModal setOpen={setOpenModal} switchingCompany={switchingCompany} />
      </Dialog>
    </>
  );
};
