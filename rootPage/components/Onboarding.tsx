import CompletedIcon from '@/icons/rootPage/CompletedIcon.svg';
import NotCompletedIcon from '@/icons/rootPage/NotCompletedIcon.svg';
import NotStartedIcon from '@/icons/rootPage/NotStartedIcon.svg';
import Step1Image from '@/icons/rootPage/Step1Img.png';
import Step2Image from '@/icons/rootPage/Step2Img.png';
import Step3Image from '@/icons/rootPage/Step3Img.png';
import Step4Image from '@/icons/rootPage/Step4Img.png';
import Step5Image from '@/icons/rootPage/Step5Img.png';
import { UserStatusResponseDto } from '@/types/userServiceTypes';
import { Button } from 'app/components/ui/NewButton';
import { logisticsPagePaths, productsPagePaths, settingsPagePaths, shopPagePaths } from 'app/constants/pagePaths';
import { FlexDir, Text } from 'app/styled-components/styles';
import { useTranslations } from 'next-intl';
import type { StaticImport } from 'next/dist/shared/lib/get-img-props';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

type TStepsTypes = {
  id: number;
  title: string;
  description: string;
  status: 'COMPLETED' | 'NOT_STARTED' | 'NOT_COMPLETED';
  image: StaticImport;
  link: string;
};
const currentSteps: Record<UserStatusResponseDto['stepResponse'], number> = {
  STEP_1: 1,
  STEP_2: 2,
  STEP_3: 3,
  STEP_4: 4,
  STEP_5: 5,
  COMPLETED: 6,
};
export const Onboarding = ({ data }: { data?: UserStatusResponseDto }) => {
  const tMain = useTranslations('main');
  const tDeliveryEdit = useTranslations('deliveryEdit');
  const router = useRouter();

  const [currenStep, setCurrentStep] = useState<number>(1);
  const dataStep = currentSteps[data?.stepResponse || 'STEP_1'];

  useEffect(() => {
    if (data?.stepResponse) {
      const step = currentSteps[data?.stepResponse];
      if (step < 6) {
        setCurrentStep(step);
      } else setCurrentStep(1);
    }
  }, [data]);

  const dataSteps: TStepsTypes[] = [
    {
      id: 1,
      title: tMain('main_createACompany'),
      description: tMain('main_onboarding_step_1_description'),
      status: 'NOT_STARTED',
      image: Step1Image,
      link: settingsPagePaths.COMPANY_REGISTER,
    },
    {
      id: 2,
      title: tMain('main_setUpShops'),
      description: tMain('main_onboarding_step_2_description'),
      status: 'NOT_STARTED',
      image: Step2Image,
      link: shopPagePaths.ROOT,
    },
    {
      id: 3,
      title: tMain('main_addItems'),
      description: tMain('main_onboarding_step_3_description'),
      status: 'NOT_STARTED',
      image: Step3Image,
      link: productsPagePaths.CREATE_MANUALLY,
    },
    {
      id: 4,
      title: tDeliveryEdit('deliveryEdit_deliveryProducts'),
      description: tMain('main_onboarding_step_4_description'),
      status: 'NOT_STARTED',
      image: Step4Image,
      link: logisticsPagePaths.DELIVERY_FORMALIZATION,
    },
    {
      id: 5,
      title: tMain('main_dispatchDelivery'),
      description: tMain('main_onboarding_step_5_description'),
      status: 'NOT_STARTED',
      image: Step5Image,
      link: logisticsPagePaths.DELIVERIES_LIST,
    },
  ];
  const updatedDataSteps = dataSteps.map(step => {
    if (dataStep === 6) {
      return {
        ...step,
        status: 'COMPLETED',
      };
    }
    if (step.id < dataStep) {
      return {
        ...step,
        status: 'COMPLETED',
      };
    }
    if (step.id === dataStep) {
      return {
        ...step,
        status: 'NOT_COMPLETED',
      };
    }
    return step;
  });

  const allCompletedSteps = updatedDataSteps.filter(step => step.status === 'COMPLETED').map(step => step.id);
  return (
    <FlexDir padding='24px' bgColor='#fff' borderRadius='16px' gap='16px'>
      <FlexDir dir='column' gap='8px'>
        {updatedDataSteps.map(steps => (
          <FlexDir
            key={steps.id}
            height='44px'
            padding='10px 12px'
            gap='8px'
            alignItems='center'
            borderRadius='12px'
            border='1px solid #F1F1F6'
            bgColor={steps.id === currenStep ? '#F1F1F6' : '#fff'}
            style={{ cursor: 'pointer', whiteSpace: 'nowrap' }}
            onClick={() => setCurrentStep(steps.id)}>
            <FlexDir width='20px' height='20px' alignItems='center' justifyContent='center'>
              {steps.status === 'COMPLETED' && <CompletedIcon />}
              {steps.status === 'NOT_STARTED' && <NotStartedIcon />}
              {steps.status === 'NOT_COMPLETED' && <NotCompletedIcon />}
            </FlexDir>
            <Text fontSize='16px' lineHeight='24px' fontWeight={500} color='#1E2057'>
              {steps.title}
            </Text>
          </FlexDir>
        ))}
      </FlexDir>
      <FlexDir dir='column' gap='16px' style={{ flex: '1' }}>
        <FlexDir justifyContent='space-between' alignItems='center'>
          <Text lineHeight='24px' fontSize='20px' fontWeight={500} color='#1E2057'>
            {tMain('main_onboarding')}
          </Text>
          <FlexDir gap='8px' alignItems='center'>
            <Text lineHeight='20px' fontSize='14px' fontWeight={500} color='#50528C'>
              {allCompletedSteps.length}/{dataSteps.length}
            </Text>
            {[1, 2, 3, 4, 5].map((item, index) => {
              const isCompleted = allCompletedSteps.includes(item);
              const isNext = allCompletedSteps.includes(index) && !isCompleted;
              return (
                <FlexDir
                  key={item}
                  width='36px'
                  height='8px'
                  borderRadius='4px'
                  bgColor={isCompleted ? '#50528C' : isNext ? 'rgba(80, 82, 140, 0.5)' : '#EAEAEF'}></FlexDir>
              );
            })}
          </FlexDir>
        </FlexDir>
        <FlexDir
          padding='20px'
          gap='24px'
          borderRadius='16px'
          border='1px solid #F1F1F6'
          justifyContent='space-between'
          alignItems='center'>
          <FlexDir dir='column' gap='8px' justifyContent='space-between' width='100%' height='172px'>
            <FlexDir dir='column' gap='8px' style={{ flex: '1' }}>
              <FlexDir justifyContent='space-between' alignItems='center' width='100%'>
                <Text lineHeight='24px' fontSize='17px' fontWeight={500} color='#1E2057'>
                  {tMain('main_stepDescription')}
                </Text>
                <FlexDir
                  padding='8px 12px'
                  borderRadius='32px'
                  bgColor={
                    updatedDataSteps[currenStep - 1].status === 'COMPLETED'
                      ? '#E4F2E3'
                      : updatedDataSteps[currenStep - 1].status === 'NOT_COMPLETED'
                      ? '#F9F1EB'
                      : '#F1F1F6'
                  }>
                  <Text
                    fontWeight={500}
                    fontSize='12px'
                    lineHeight='16px'
                    color={
                      updatedDataSteps[currenStep - 1].status === 'COMPLETED'
                        ? '#46BC44'
                        : updatedDataSteps[currenStep - 1].status === 'NOT_COMPLETED'
                        ? '#FD6E08'
                        : '#1E2057'
                    }>
                    {updatedDataSteps[currenStep - 1].status === 'COMPLETED'
                      ? tMain('main_completed')
                      : updatedDataSteps[currenStep - 1].status === 'NOT_COMPLETED'
                      ? tMain('main_notCompleted')
                      : tMain('main_notStarted')}
                  </Text>
                </FlexDir>
              </FlexDir>
              <Text
                lineHeight='20px'
                fontSize='14px'
                fontWeight={500}
                color='#7F80AA'
                style={{
                  overflowY: 'auto',
                  height: '100%',
                  maxHeight: updatedDataSteps[currenStep - 1].status === 'NOT_COMPLETED' ? '96px' : '130px',
                }}>
                {updatedDataSteps[currenStep - 1].description}
              </Text>
            </FlexDir>
            <FlexDir width='160px'>
              {updatedDataSteps[currenStep - 1].status === 'NOT_COMPLETED' && (
                <Button
                  variant='secondary'
                  size='medium'
                  onClick={() => router.push(updatedDataSteps[currenStep - 1].link)}>
                  {tMain('main_goToExecution')}
                </Button>
              )}
            </FlexDir>
          </FlexDir>

          <Image
            src={updatedDataSteps[currenStep - 1].image}
            alt='img'
            height={172}
            width={0}
            unoptimized
            style={{
              objectFit: 'contain',
              borderRadius: '16px',
              maxHeight: '172px',
              maxWidth: '384px',
              width: '28%',
            }}
          />
        </FlexDir>
      </FlexDir>
    </FlexDir>
  );
};
