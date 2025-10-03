import InfoBlockOnlyRead from 'app/components/InfoBlockOnlyRead';
import { FlexDir, Text } from 'app/styled-components/styles';
import { IVerificationPageState } from 'app/utils/interfaces';
import { useTranslations } from 'next-intl';
import ErrorMiniIcon from 'public/static/newIcons/profile/verification/error.svg';
import VerifiedRejected from 'public/static/newIcons/profile/verification/Rejected.svg';
import SuccessMiniIcon from 'public/static/newIcons/profile/verification/success.svg';
import VerifiedSuccess from 'public/static/newIcons/profile/verification/Successfully.svg';
import ClockIcon from 'public/static/newIcons/profile/verification/Time.svg';
import VerifiedWaiting from 'public/static/newIcons/profile/verification/Verifaying.svg';
import WaitingMiniIcon from 'public/static/newIcons/profile/verification/waiting.svg';
import type { Dispatch, FC, SetStateAction } from 'react';

interface VerificationSuccessfullyProps {
  userCredentialsData?: IVerificationPageState;
  setUpdatingDataAfterRejected: Dispatch<SetStateAction<boolean>>;
}

type VerifyStatus = 'CONFIRMED' | 'REJECTED' | 'UNDER_REVIEW';

type VerificationInfoType = Record<
  VerifyStatus,
  {
    miniIcon: {
      color: string;
      icon: JSX.Element;
      title: string;
    };
    icon: JSX.Element | null;
    title: string;
    desc: string;
    el?: JSX.Element;
  }
>;

export const VerificationSuccessfully: FC<VerificationSuccessfullyProps> = ({
  userCredentialsData,
  setUpdatingDataAfterRejected,
}) => {
  const tProfile = useTranslations('profile');
  const tMain = useTranslations('main');
  const tAdmin = useTranslations('admin');
  const tCommon = useTranslations('common');

  const status: VerifyStatus = (userCredentialsData?.status as VerifyStatus) ?? 'UNDER_REVIEW';

  const VerificationInfo: VerificationInfoType = {
    CONFIRMED: {
      miniIcon: { color: '#46BC44', icon: <SuccessMiniIcon />, title: tProfile('profile_verified') },
      icon: <VerifiedSuccess />,
      title: tProfile('profile_verificationSuccessfullyCompleted'),
      desc: tProfile('profile_successfullyApproved'),
    },
    REJECTED: {
      miniIcon: { color: '#DB1E36', icon: <ErrorMiniIcon />, title: tCommon('common_error') },
      icon: <VerifiedRejected />,
      title: tMain('main_verificationError'),
      desc: tMain('main_verificationError_desc'),
      el: (
        <FlexDir
          borderRadius='53px'
          bgColor='#50528C'
          padding='10px 24px'
          width='155px'
          height='44px'
          justifyContent='center'
          alignItems='center'
          style={{ cursor: 'pointer' }}
          onClick={() => setUpdatingDataAfterRejected(true)}>
          <Text lineHeight='20px' fontSize='14px' fontWeight={500} color='#FFF'>
            {tMain('main_updateData')}
          </Text>
        </FlexDir>
      ),
    },
    UNDER_REVIEW: {
      miniIcon: { color: '#7F80AA', icon: <WaitingMiniIcon />, title: tMain('main_inProcessOfVerification') },
      icon: <VerifiedWaiting />,
      title: tMain('main_verifyingYourDocuments'),
      desc: tMain('main_waitingVerifyYourCardDetails'),
      el: (
        <FlexDir justifyContent='space-between' bgColor='#7F80AA' borderRadius='12px' padding='8px 16px'>
          <ClockIcon style={{ marginRight: '8px' }} />
          <Text fontSize='14px' lineHeight='24px' fontWeight={500} color='#FFF' mr='25px'>
            {tMain('main_verificationPeriod')}
          </Text>
          <Text fontSize='14px' lineHeight='24px' fontWeight={500} color='#FFF'>
            {tMain('main_verificationPeriodHours')}
          </Text>
        </FlexDir>
      ),
    },
  };

  return (
    <FlexDir width='100%' gap='20px'>
      <FlexDir dir='column' gap='4px' style={{ flex: '1' }}>
        <Text fontSize='20px' lineHeight='24px' fontWeight={500}>
          {tProfile('profile_personalInformation')}
        </Text>
        <Text fontSize='16px' lineHeight='24px' fontWeight={500} color='#7F80AA'>
          {tProfile('profile_fillFieldsWithPersonalData')}
        </Text>
        <FlexDir gap='12px' bgColor='#F9F9F9' padding='0 24px' mt='12px' borderRadius='16px' dir='column'>
          <InfoBlockOnlyRead
            title={tAdmin('techSupport_userCard_fullName')}
            text={`${userCredentialsData?.firstName} ${userCredentialsData?.lastName}`}
          />
          <InfoBlockOnlyRead title={tCommon('common_dateOfBirth')} text={`${userCredentialsData?.birthDate}`} />
          <InfoBlockOnlyRead title={tCommon('common_idCard')} text={`${userCredentialsData?.credentialNumber}`} />
        </FlexDir>
      </FlexDir>
      <FlexDir dir='column' height='100%' gap='16px' style={{ flex: '1' }}>
        <FlexDir dir='column' gap='4px'>
          <FlexDir justifyContent='space-between'>
            <Text fontSize='20px' lineHeight='24px' color='#1E2057' fontWeight={500}>
              {tAdmin('techSupport_userCard_verificationStatus')}
            </Text>
            <FlexDir
              padding='4px 10px 4px 4px'
              gap='4px'
              borderRadius='28px'
              bgColor={VerificationInfo[status].miniIcon.color}>
              {VerificationInfo[status].miniIcon.icon}
              <Text color='#fff' lineHeight='16px' fontSize='12px'>
                {VerificationInfo[status].miniIcon.title}
              </Text>
            </FlexDir>
          </FlexDir>
          <Text lineHeight='24px' fontSize='16px' color='#7F80AA' fontWeight={500}>
            {tMain('main_verificationByIdCard')}
          </Text>
        </FlexDir>
        <FlexDir
          dir='column'
          justifyContent='center'
          alignItems='center'
          bgColor='#F9F9F9'
          borderRadius='15px'
          style={{ flex: '1' }}
          gap='16px'>
          {VerificationInfo[status].icon}
          <FlexDir dir='column' gap='4px'>
            <Text width='400px' lineHeight='24px' fontSize='20px' color='#1E2057' fontWeight={500} textAlign='center'>
              {VerificationInfo[status].title}
            </Text>
            <Text width='400px' fontSize='16px' lineHeight='24px' fontWeight={500} color='#7F80AA' textAlign='center'>
              {VerificationInfo[status].desc}
            </Text>
          </FlexDir>
          {VerificationInfo[status].el}
        </FlexDir>
      </FlexDir>
    </FlexDir>
  );
};
