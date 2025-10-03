'use client';
import { Dialog } from '@mui/material';
import { useQueryClient } from '@tanstack/react-query';
import StepperComponent from 'app/components/Stepper/StepperComponent';
import { TooltipWithIcon } from 'app/components/ui';
import { shopPagePaths } from 'app/constants/pagePaths';
import { useTypedSelector } from 'app/hooks/redux';
import useStepper from 'app/hooks/useStepper';
import { userProfileApi } from 'app/store/features/profile/profile.api';
import { shopApi, useCreateShopMutation } from 'app/store/features/shop/shop.api';
import { ArrowLeftIcon } from 'app/styled-components/NewIcons.styled';
import { FlexDir } from 'app/styled-components/styles';
import { stepsAddShop } from 'app/utils/constants';
import { isContactsFieldsNotEmpty, isDetailsCreateShopFieldsNotEmpty } from 'app/utils/functions';
import { IShopRegisterState } from 'app/utils/interfaces';
import { ModalToBack } from 'app/view/(root)/(employees)/company/shop/profile-create-shop/ModalToBack';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ProfileCreateShopBlockContacts } from './ProfileCreateShopBlockContacts';
import { ProfileCreateShopBlockDetails } from './ProfileCreateShopBlockDetails';
import { ProfileCreateShopFooter } from './ProfileCreateShopFooter';
import ShopSuccessCreateBlock from './ShopSuccessCreateBlock';
import { Heading } from 'app/components/ui/Typography';

export const ProfileCreateShopParent = () => {
  const tMain = useTranslations('main');
  const tCommon = useTranslations('common');
  const tTooltip = useTranslations('tooltip');

  const router = useRouter();
  const [createShop, { isLoading }] = useCreateShopMutation();
  const queryClient = useQueryClient();

  const mainCompanyId = useTypedSelector(state => state.profileReducer?.userInfo?.mainCompanyId);
  const [error, setError] = useState<boolean>(false);
  const { activeStep, setActiveStep, handleBack, handleNextSingleStep } = useStepper(0, stepsAddShop(tMain));
  const [pastSteps, setPastSteps] = useState<number[]>([]);

  const [payloadData, setPayloadData] = useState(null);
  const [isToggleContacts, setIsToggleContacts] = useState(true);
  const [isSuccessFullCreateShop, setIsSuccessFullCreateShop] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  const toggleModal = () => {
    setOpenModal(p => !p);
  };
  const [profileCreateShopRegisterState, setProfileCreateShopRegisterState] = useState<IShopRegisterState>({
    name: '',
    description: '',
    avatarId: 0,
    contactPhone: '',
    contactEmail: '',
    messengers: null,
    useCompanyMessenger: false,
    avatarUrl: '',
  });

  const requestData = {
    name: profileCreateShopRegisterState.name,
    description: profileCreateShopRegisterState.description || '',
    avatarId: profileCreateShopRegisterState.avatarId,
    contactPhone: profileCreateShopRegisterState.contactPhone,
    contactEmail: profileCreateShopRegisterState.contactEmail,
    messengers: profileCreateShopRegisterState?.messengers?.length
      ? profileCreateShopRegisterState.messengers
          .filter(block => block?.type?.value && block?.socialId)
          .map(block => ({
            type: block?.type?.value,
            socialId: block?.socialId,
            main: block.main,
          }))
      : [],
    useCompanyMessenger: profileCreateShopRegisterState.useCompanyMessenger,
  };

  const updateProfileCreateShopRegisterState = (data: Record<string, string | number | null>) => {
    error && setError(false);
    setProfileCreateShopRegisterState(prev => ({
      ...prev,
      ...data,
    }));
  };

  const [triggerGetSidebarShopsApi] = shopApi.endpoints.getSidebarShops.useLazyQuery();
  const [triggerGetUserInfoApi] = userProfileApi.endpoints.getUserInfo.useLazyQuery();

  const handleCreateShop = () => {
    createShop(requestData)
      .unwrap()
      .then(payload => {
        setPayloadData(payload);
        setIsSuccessFullCreateShop(true);
        queryClient.invalidateQueries({ queryKey: ['ALL_SHOPS'] });

        setTimeout(() => {
          triggerGetSidebarShopsApi(mainCompanyId);
          triggerGetUserInfoApi('');
        }, 1000);
      });
  };

  const handleButtonClick = () => {
    setError(false);
    if (activeStep === 0) {
      if (!isDetailsCreateShopFieldsNotEmpty({ state: profileCreateShopRegisterState })) {
        setError(true);
        return;
      }
      handleNextSingleStep();
    } else if (activeStep === 1) {
      if (!isContactsFieldsNotEmpty({ state: profileCreateShopRegisterState })) {
        setError(true);
        return;
      }
      handleCreateShop();
    }
  };

  useEffect(() => {
    setPastSteps(pastSteps => (pastSteps.includes(activeStep) ? pastSteps : [...pastSteps, activeStep]));
  }, [activeStep]);

  const onStepClick = (index: number) => {
    if (pastSteps.includes(index) && !isSuccessFullCreateShop) {
      setActiveStep(index);
    }
  };

  return (
    <FlexDir dir='column' gap='20px' height='100%'>
      <FlexDir
        onClick={isSuccessFullCreateShop ? () => router.push(shopPagePaths.ROOT) : toggleModal}
        gap='12px'
        alignItems='center'
        style={{ cursor: 'pointer' }}>
        <ArrowLeftIcon />
        <Heading variant='h2'>{tMain('shop_shopList_AddAShop')}</Heading>
        <FlexDir mt='4px'>
          <TooltipWithIcon tooltipText={tTooltip('tooltip_thisPageQuideThroughAllStepsAddingNewStore')} />
        </FlexDir>
      </FlexDir>

      <StepperComponent steps={stepsAddShop(tMain)} activeStep={activeStep} onStepClick={onStepClick} />

      {activeStep === 0 && (
        <ProfileCreateShopBlockDetails
          error={error}
          updateParentData={updateProfileCreateShopRegisterState}
          profileCreateShopRegisterState={profileCreateShopRegisterState}
        />
      )}
      {activeStep === 1 &&
        (isSuccessFullCreateShop ? (
          <ShopSuccessCreateBlock payload={payloadData} />
        ) : (
          <ProfileCreateShopBlockContacts
            error={error}
            updateParentData={updateProfileCreateShopRegisterState}
            state={profileCreateShopRegisterState}
            onChangeChecked={() => setIsToggleContacts(!isToggleContacts)}
            titleToggleSwitch={tCommon('common_contactsBlock_useCompanyContacts')}
            checked={isToggleContacts}
            mainCompanyId={mainCompanyId}
          />
        ))}
      {activeStep === 1 && isSuccessFullCreateShop ? null : (
        <ProfileCreateShopFooter
          activeStep={activeStep}
          handleBack={handleBack}
          handleButtonClick={handleButtonClick}
          isLoading={isLoading}
        />
      )}
      <FlexDir height='44px' />
      <Dialog
        open={openModal}
        onClose={toggleModal}
        PaperProps={{
          sx: {
            maxWidth: '584px',
            width: '584px',
            borderRadius: '40px',
            padding: '40px',
          },
        }}>
        <ModalToBack toggleModal={toggleModal} />
      </Dialog>
    </FlexDir>
  );
};
