'use client';
import TableIcon from '@/icons/TableIcon.svg';
import { SelectV2 } from 'app/components/SelectV2';
import { Slider, SliderButtons } from 'app/components/Slider';
import { SearchInput, TooltipWithIcon } from 'app/components/ui';
import { Button } from 'app/components/ui/NewButton';
import { settingsPagePaths } from 'app/constants/pagePaths';
import { useGetCompaniesQuery } from 'app/store/features/company/company.api';
import {
  useGetCompanyRoleOptionsQuery,
  useGetCompanyTypeOptionsQuery,
} from 'app/store/features/lookup-services/lookup-services.api';
import { ProductsCardIcon } from 'app/styled-components/NewIcons.styled';
import { FlexDir, Text } from 'app/styled-components/styles';
import { showError } from 'app/utils/functions';
import { Option } from 'app/utils/interfaces';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { BadgeStyled } from '../Companies.styled';
import { CompanyList } from './CompanyList';
import { CompanyLessInfoDto } from 'app/api/types/userServiceTypes';

export const CompanyHeader = () => {
  const router = useRouter();
  const tCommon = useTranslations('common');
  const tMain = useTranslations('main');
  const tTooltip = useTranslations('tooltip');

  const [viewList, setViewList] = useState(() => {
    const mode = typeof window !== 'undefined' && localStorage.getItem('modeCompanyPage');
    return mode || 'cards';
  });
  const [activeTab, setActiveTab] = useState<number>(viewList === 'cards' ? 0 : 1);

  useEffect(() => {
    if (activeTab === 0) {
      setViewList('cards');
      localStorage.setItem('modeCompanyPage', 'cards');
    } else {
      setViewList('rowList');
      localStorage.setItem('modeCompanyPage', 'rowList');
    }
  }, [activeTab]);

  const { data: companiesData = [], isLoading: isCompaniesLoading } = useGetCompaniesQuery('');

  const companies = companiesData?.filter((item: { type: string }) => item?.type !== 'TEST');
  const [searchValue, setSearchValue] = useState('');
  const { data: typeOptions } = useGetCompanyTypeOptionsQuery('');
  const { data: roleOptions } = useGetCompanyRoleOptionsQuery('');

  const [selectedType, setSelectedType] = useState<Option | null>(null);
  const [selectedRole, setSelectedRole] = useState<Option | null>(null);

  const filteredType = selectedType?.value
    ? companies?.filter((item: CompanyLessInfoDto) => item.type === selectedType?.value)
    : companies;
  const filteredRole = selectedRole?.value
    ? filteredType?.filter((item: CompanyLessInfoDto) => item.role === selectedRole?.value)
    : filteredType;
  const filteredCompanies = filteredRole?.filter(({ name, englishName }) => {
    return (
      name?.toLowerCase().includes(searchValue.toLowerCase()) ||
      englishName?.toLowerCase().includes(searchValue.toLowerCase())
    );
  });
  const roleOptionsArr = useMemo(() => {
    return roleOptions?.map((item: any) => ({ value: item.code, label: item.name }));
  }, [roleOptions]);
  const typeOptionsArr = useMemo(() => {
    return typeOptions?.map((item: any) => ({ value: item.code, label: item.name }));
  }, [typeOptions]);

  const filteredButtons = (): SliderButtons[] => [
    {
      id: 0,
      title: tMain('products_cards'),
      iconPosition: 'LEFT',
      icon: <ProductsCardIcon active />,
    },
    {
      id: 1,
      title: tMain('main_list'),
      iconPosition: 'LEFT',
      icon: <TableIcon />,
    },
  ];

  return (
    <>
      <FlexDir justifyContent='space-between' alignItems='center' mb='16px' height='50px'>
        <FlexDir gap='12px' alignItems='center'>
          <Text fontSize='24px' fontWeight={500} lineHeight='32px' color='#1E2057'>
            {tCommon('common_companies')}
          </Text>
          {companies.length > 0 && (
            <BadgeStyled>
              <Text fontSize='14px' fontWeight={500} lineHeight='24px' color='#fff'>
                {companies?.length}
              </Text>
            </BadgeStyled>
          )}
          <TooltipWithIcon tooltipText={tTooltip('tooltip_thisPageContainsInformationAboutAllYourCompanies')} />
        </FlexDir>
        {companies?.length > 0 && (
          <FlexDir>
            <Button
              size='medium'
              onClick={() =>
                companies.length >= 10
                  ? showError(tMain('main_tooManyCompanies'))
                  : router.push(settingsPagePaths.COMPANY_REGISTER)
              }>
              {tCommon('common_addCompany')}
            </Button>
          </FlexDir>
        )}
      </FlexDir>

      <FlexDir gap='12px' alignItems='flex-start' height='48px' justifyContent='space-between' mb='20px'>
        <div style={{ flex: '1' }}>
          <SearchInput
            width='100%'
            border='1px solid #EAEAEF'
            searchValue={searchValue}
            changeInputSearch={e => setSearchValue(e.target.value)}
          />
        </div>
        <FlexDir gap='12px'>
          <FlexDir style={{ flex: '1', width: '220px' }}>
            <SelectV2
              width='100%'
              placeholder={tCommon('common_companyType')}
              value={selectedType}
              options={typeOptionsArr}
              hidePlaceholderOnSelect
              isClearable
              onChange={(selection: Option) => {
                setSelectedType(selection);
              }}
            />
          </FlexDir>
          <FlexDir style={{ flex: '1', width: '220px' }}>
            <SelectV2
              width='100%'
              placeholder={tCommon('common_roles')}
              value={selectedRole}
              options={roleOptionsArr}
              hidePlaceholderOnSelect
              isClearable
              onChange={(selection: Option) => {
                setSelectedRole(selection);
              }}
            />
          </FlexDir>
          <FlexDir width='198px'>
            <Slider
              buttons={filteredButtons()}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              layoutOptions={{
                activeBackgroundColor: '#fff',
                backgroundColor: '#F1F1F6',
                tabTextActiveColor: '#fff',
                tabTextColor: '#1E2057',
              }}
            />
          </FlexDir>
        </FlexDir>
      </FlexDir>

      <CompanyList
        filteredCompanies={filteredCompanies}
        isCompaniesLoading={isCompaniesLoading}
        companies={companies}
        viewList={viewList}
      />
    </>
  );
};
