'use client';

import { Skeleton } from '@mui/material';
import { Button } from 'app/components/ui/NewButton';
import { VerticalScrollbarWithAnimation } from 'app/components/VerticalScrollbarWithAnimation';
import { settingsPagePaths } from 'app/constants/pagePaths';
import { Plus24Icon, Plus68Icon, SearchNotFoundOrangeIcon } from 'app/styled-components/NewIcons.styled';
import { FlexDir, Text } from 'app/styled-components/styles';
import CompanyAnimation from 'app/utils/animations/EmptyCompanyAnimation.json';
import Lottie from 'lottie-react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { FC, useRef } from 'react';
import { CompanyCard } from './CompanyCard';
import { CompanyCardRow } from './CompanyCardRow';
import { CompanyLessInfoDto } from 'app/api/types/userServiceTypes';

interface ICompanyList {
  filteredCompanies: CompanyLessInfoDto[];
  isCompaniesLoading: boolean;
  companies: CompanyLessInfoDto[];
  viewList: string;
}

export const CompanyList: FC<ICompanyList> = ({ filteredCompanies, isCompaniesLoading, companies, viewList }) => {
  const router = useRouter();
  const parentRef = useRef<HTMLDivElement>(null);
  const tMain = useTranslations('main');
  const tCommon = useTranslations('common');

  return (
    <>
      {companies?.length === 0 && !isCompaniesLoading ? (
        <FlexDir dir='column' alignItems='center' alignSelf='center' height='100%' justifyContent='center'>
          <FlexDir width='180px' height='180px' mt='73px'>
            <Lottie animationData={CompanyAnimation} />
          </FlexDir>
          <FlexDir alignSelf='center' mb='12px'>
            <Text textAlign='center' fontSize='32px' fontWeight={500} lineHeight='40px' color='#1E2057'>
              {tMain('company_companyList_dontHaveActiveCompanies')}
            </Text>
          </FlexDir>
          <FlexDir alignSelf='center' width='314px' mb='60px'>
            <Text textAlign='center' width='314px' fontSize='16px' fontWeight={500} lineHeight='24px' color='#7F80AA'>
              {tMain('company_companyList_startYourOwnCompany')}
            </Text>
          </FlexDir>
          <FlexDir>
            <Button variant='secondary' onClick={() => router.push(settingsPagePaths.COMPANY_REGISTER)}>
              {tCommon('common_addCompany')}
            </Button>
          </FlexDir>
        </FlexDir>
      ) : (
        filteredCompanies?.length !== 0 && (
          <VerticalScrollbarWithAnimation scrollableRef={parentRef}>
            <FlexDir
              style={{
                display: viewList === 'cards' ? 'grid' : 'flex',
                gridTemplateColumns: viewList === 'cards' ? 'repeat(auto-fill, minmax(275px, 1fr))' : '',
                rowGap: '20px',
                columnGap: '20px',
                padding: '22px 0 22px 0',
                flexWrap: 'wrap',
              }}>
              {filteredCompanies?.length > 0 &&
                !isCompaniesLoading &&
                filteredCompanies?.map((company: CompanyLessInfoDto) =>
                  viewList === 'cards' ? (
                    <CompanyCard key={company.companyId} {...company} viewList={viewList} />
                  ) : (
                    <CompanyCardRow key={company.companyId} {...company} viewList={viewList} />
                  ),
                )}

              {isCompaniesLoading &&
                [1, 2, 3, 4, 5, 6, 7, 8].map((_, index) => (
                  <Skeleton
                    key={index}
                    variant='rectangular'
                    width='100%'
                    height={viewList === 'cards' ? 345 : 92}
                    style={{ borderRadius: 16 }}
                  />
                ))}

              {companies?.length === 1 && filteredCompanies?.length === 1 && (
                <FlexDir
                  pointer
                  justifyContent='center'
                  alignItems='center'
                  dir={viewList === 'cards' ? 'column' : 'row'}
                  width='100%'
                  height={viewList === 'cards' ? '345px' : '92px'}
                  gap={viewList === 'cards' ? '20px' : '8px'}
                  padding={viewList === 'cards' ? '0 80px' : '0 80px 0 40px'}
                  borderRadius='20px'
                  border='1px solid rgba(127, 128, 170,
              0.20)'
                  bgColor='rgba(241, 241, 246, 0.50)'
                  onClick={() => router.push(settingsPagePaths.COMPANY_REGISTER)}>
                  {viewList === 'cards' ? <Plus68Icon /> : <Plus24Icon />}
                  <Text textAlign='center' fontSize='16px' fontWeight={500} lineHeight='24px' color='#50528C'>
                    {tMain('company_companyList_addACompany')}
                  </Text>
                </FlexDir>
              )}
            </FlexDir>
          </VerticalScrollbarWithAnimation>
        )
      )}
      {filteredCompanies?.length === 0 && companies?.length !== 0 && (
        <FlexDir dir='column' alignSelf='center' alignItems='center' height='100%' justifyContent='center'>
          <SearchNotFoundOrangeIcon style={{ marginBottom: '40px' }} />
          <Text fontSize='32px' fontWeight={500} lineHeight='40px' color='#1E2057' mb='18px'>
            {tCommon('common_nothingWasFound')}
          </Text>
          <Text
            textAlign='center'
            width='364px'
            fontSize='16px'
            fontWeight={500}
            lineHeight='28px'
            color='rgba(80, 82, 140, 0.60)'>
            {tMain('company_companyList_activeCompanyNotFound')}
          </Text>
        </FlexDir>
      )}
    </>
  );
};
