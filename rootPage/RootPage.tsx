import { PageSpinner, PageSpinnerWrapper } from 'app/components/ui/Spinners/PageSpinner.styled';
import { VerticalScrollbarWithAnimation } from 'app/components/VerticalScrollbarWithAnimation';
import { useGetCheckInfoQuery } from 'app/store/features/balance/balance.api';
import {
  useGetFinanceWidgetQuery,
  useGetLogisticWidgetQuery,
  useGetProductsWidgetQuery,
  useGetUserMainStepQuery,
} from 'app/store/features/mainPage/mainPage.api';
import { useGetUserProfileDataQuery } from 'app/store/features/profile/profile.api';
import { FlexDir, Text } from 'app/styled-components/styles';
import Cookies from 'js-cookie';
import { useTranslations } from 'next-intl';
import { useEffect, useRef } from 'react';
import {
  Analytics,
  DeliveryProducts,
  Finance,
  KnowledgeBase,
  Onboarding,
  PriceCalculator,
  Products,
} from './components';

export const RootPage = () => {
  const tMain = useTranslations('main');
  const parentRef = useRef<HTMLDivElement>(null);
  const step = Cookies.get('step');
  const { data, isLoading } = useGetUserProfileDataQuery('');
  const { data: productWidgetData, isLoading: productWidgetLoading } = useGetProductsWidgetQuery('');
  const { data: logisticWidgetData, isLoading: logisticWidgetLoading } = useGetLogisticWidgetQuery('');
  const { data: checkCompanyStatus } = useGetCheckInfoQuery('');
  const { data: userActiveStep } = useGetUserMainStepQuery('', { skip: step === 'COMPLETED' });
  const { data: financeWidgetData, isLoading: financeLoading } = useGetFinanceWidgetQuery('', {
    skip: data?.status !== 'CONFIRMED' || !checkCompanyStatus || checkCompanyStatus?.isTestCompany,
  });
  const isLoadingPage = productWidgetLoading || logisticWidgetLoading || financeLoading || isLoading;

  useEffect(() => {
    if (userActiveStep) {
      Cookies.set('step', userActiveStep.stepResponse);
    }
  }, [userActiveStep]);

  return (
    <>
      <FlexDir mb='20px' padding='8px 0'>
        <Text fontSize='32px' fontWeight={500} lineHeight='36px' color='#1E2057'>
          {tMain('main_welcomeTo') + ' '}
          <span style={{ color: '#FD6E08' }}>Waidoo</span>
          {`, ${(data?.firstName + ' ' + data?.lastName).trim()}!`}
        </Text>
      </FlexDir>
      {isLoadingPage ? (
        <PageSpinnerWrapper>
          <PageSpinner />
        </PageSpinnerWrapper>
      ) : (
        <VerticalScrollbarWithAnimation scrollableRef={parentRef} scrollBehavior>
          <FlexDir dir='column' gap='16px'>
            {userActiveStep?.stepResponse !== 'COMPLETED' && <Onboarding data={userActiveStep} />}
            <FlexDir gap='16px' justifyContent='space-between' flexWrap='wrap'>
              <Products data={productWidgetData} />
              <DeliveryProducts data={logisticWidgetData} />
              <Finance data={financeWidgetData} />
              <PriceCalculator />
              <Analytics />
              <KnowledgeBase />
            </FlexDir>
          </FlexDir>
        </VerticalScrollbarWithAnimation>
      )}
    </>
  );
};
