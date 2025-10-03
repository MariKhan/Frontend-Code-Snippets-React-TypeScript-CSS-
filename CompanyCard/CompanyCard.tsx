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
import { Heading, Paragraph } from 'app/components/ui/Typography';

export const CompanyCard: FC<CompanyLessInfoDto & { viewList: string }> = ({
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
        <FlexDir dir='column' padding='24px 24px 0 24px'>
          <FlexDir
            padding='0 0 24px 0 '
            style={{ borderBottom: '1px solid  #EAEAEF', cursor: 'pointer' }}
            onClick={() =>
              role.toUpperCase() !== 'STAFF'
                ? router.push(`${settingsPagePaths.COMPANY_ID.replace(':companyId', String(companyId))}`)
                : {}
            }>
            <FlexDir>
              <Image
                src={avatarLink || User}
                alt={tCommon('common_companyAvatarImage')}
                width={80}
                height={80}
                style={{ borderRadius: '60px' }}
              />

              <FlexDir>
                {role.toUpperCase() === 'STAFF' ? (
                  <Tooltip title={tMain('company_companyCard_editingViewingNotAvailable')}>
                    <LockGrayIcon />
                  </Tooltip>
                ) : (
                  <UnlockGreenIcon />
                )}
              </FlexDir>
            </FlexDir>

            <FlexDir dir='column' gap='8px'>
              <FlexDir dir='column' width='140px'>
                <Heading variant='h5' color='purple-800' ellipsis>
                  {name}
                </Heading>
                <Paragraph variant='middle' color='purple-600' ellipsis>
                  {englishName || ' '}
                </Paragraph>
              </FlexDir>

              {findCurrentRole && (
                <FlexDir>
                  <FlexDir
                    bgColor={findCurrentRole?.bgColor}
                    borderRadius='28px'
                    padding='4px 10px 4px 4px '
                    gap='4px'
                    alignItems='center'>
                    <ProfileWhiteIcon />
                    <Paragraph variant='small' color='white'>
                      {findCurrentRole?.label}
                    </Paragraph>
                  </FlexDir>
                </FlexDir>
              )}
            </FlexDir>
          </FlexDir>

          <FlexDir
            dir='column'
            gap='16px'
            mt='24px'
            style={{ borderBottom: !isMain ? '1px solid #EAEAEF' : '1px solid transparent' }}>
            <FlexDir justifyContent='space-between'>
              <FlexDir gap='8px' alignItems='center'>
                <CompaniesLightBlue16Icon />
                <Paragraph variant='middle' color='purple-600'>
                  {tCommon('common_companyType')}
                </Paragraph>
              </FlexDir>
              <Paragraph variant='middle' color='purple-700'>
                {type === 'CUSTOMER' ? tMain('main_customer') : tCommon('common_company')}
              </Paragraph>
            </FlexDir>
            <FlexDir justifyContent='space-between'>
              <FlexDir gap='8px' alignItems='center'>
                <BagLightBlueIcon />
                <Paragraph variant='middle' color='purple-600'>
                  {tCommon('common_stores')}
                </Paragraph>
              </FlexDir>
              <Paragraph variant='middle' color='purple-700'>
                {shopCount}
              </Paragraph>
            </FlexDir>

            <FlexDir justifyContent='space-between' height='24px' mb='24px'>
              <FlexDir gap='8px' alignItems='center'>
                <AdminsLightBlue16Icon />
                <Paragraph variant='middle' color='purple-600'>
                  {tMain('company_companyCard_admins')}
                </Paragraph>
              </FlexDir>

              {role?.toLowerCase() === 'staff' ? (
                <Paragraph variant='middle' color='purple-700'>
                  {tMain('company_companyCard_N/A')}
                </Paragraph>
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
                          <Paragraph variant='small' color='white'>
                            +{admins?.remainQuantity}
                          </Paragraph>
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
          <Paragraph variant='middle' color={isMain ? 'white' : 'purple-600'}>
            {isMain ? tMain('purchaseOrder_seeMore') : tMain('company_companyCard_selectCompany')}
          </Paragraph>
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
