import CloseIcon from '@mui/icons-material/Close';
import { Tooltip } from 'app/components/ui/Tooltip';
import { settingsPagePaths } from 'app/constants/pagePaths';
import { useGetCompaniesQuery } from 'app/store/features/company/company.api';
import { FlexDir, Text } from 'app/styled-components/styles';
import { useTranslations } from 'next-intl';
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import ArrowRightIcon from '../../../../../../public/static/newIcons/profile/ArrowRight.svg';
import CompanyIcon from '../../../../../../public/static/newIcons/profile/Company.svg';
import CustomerIcon from '../../../../../../public/static/newIcons/profile/Customer.svg';
import CircleQuestionIcon from '../../../../../../public/static/newIcons/QuestionCircle.svg';
import { CompanyLessInfoDto } from 'app/api/types/userServiceTypes';

interface AddCompanyModalProps {
  toggleModal: () => void;
  isCustomerCompany: boolean;
}

export const AddCompanyModal = ({ toggleModal, isCustomerCompany }: AddCompanyModalProps) => {
  const tMain = useTranslations('main');
  const tCommon = useTranslations('common');
  const tProfile = useTranslations('profile');
  const tTooltip = useTranslations('tooltip');

  const router = useRouter();
  const { data: companies = [] } = useGetCompaniesQuery('');

  const CompanyType = [
    {
      icon: <CustomerIcon />,
      header: tMain('main_customer'),
      subHeader: tMain('main_addCustomer_desc'),
      tooltipInfo: tTooltip('tooltip_tooltipCustomer'),
      path: settingsPagePaths.COMPANY_REGISTER_CUSTOMER,
    },
    {
      icon: <CompanyIcon />,
      header: tCommon('common_company'),
      subHeader: tMain('main_addCompany_desc'),
      tooltipInfo: tTooltip('tooltip_tooltipCompany'),
      path: settingsPagePaths.COMPANY_REGISTER_LEGAL,
    },
  ];

  const showError = (text: string) => {
    toast &&
      toast.error(`${text}`, {
        position: 'top-right',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: 'light',
      });
  };

  const handleClick = (
    el: { header: string; path: string },
    isCustomerCompany: boolean,
    companies: CompanyLessInfoDto[],
    router: AppRouterInstance,
  ) => {
    if (el.header === tMain('main_customer') && isCustomerCompany) {
      return null;
    }

    if (companies.length <= 10) {
      router.push(el.path);
    } else {
      showError(tMain('main_tooManyCompanies'));
    }
  };

  return (
    <FlexDir dir='column' style={{ position: 'relative' }} onClick={e => e.stopPropagation()}>
      <FlexDir alignItems='center' dir='column' gap='16px' mb='24px'>
        <FlexDir
          cursor='pointer'
          onClick={toggleModal}
          style={{
            position: 'absolute',
            cursor: 'pointer',
            top: '0',
            right: '0',
          }}>
          <CloseIcon htmlColor='#1E2057' />
        </FlexDir>
        <Text fontSize='24px' lineHeight='32px' fontWeight={500}>
          {tCommon('common_addCompany')}
        </Text>
        <Text fontSize='14px' lineHeight='24px' fontWeight={500} color='#7F80AA'>
          {tProfile('profile_selectTypeCompanyForCreate')}
        </Text>
      </FlexDir>
      {CompanyType?.map((el, index) => (
        <FlexDir
          key={index}
          bgColor='#F7F7FA'
          alignItems='center'
          justifyContent='space-between'
          padding='24px '
          mb='12px'
          borderRadius='20px'
          cursor='pointer'
          disabled={el.header === tMain('main_customer') && isCustomerCompany}
          onClick={() => handleClick(el, isCustomerCompany, companies, router)}>
          <FlexDir>
            <FlexDir mr='12px'>{el.icon}</FlexDir>
            <FlexDir dir='column' gap='8px'>
              <FlexDir gap='8px' alignItems='center'>
                <Text fontSize='16px' lineHeight='24px' fontWeight={500} color='#50528C'>
                  {el.header}
                </Text>
                <Tooltip title={el.tooltipInfo}>
                  <FlexDir>
                    <CircleQuestionIcon />
                  </FlexDir>
                </Tooltip>
              </FlexDir>
              <Text fontSize='12px' lineHeight='16px' fontWeight={500} color='#7F80AA'>
                {el.subHeader}
              </Text>
            </FlexDir>
          </FlexDir>
          <ArrowRightIcon />
        </FlexDir>
      ))}
    </FlexDir>
  );
};
