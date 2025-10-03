import { UserProfileInfoDto } from '@/types/userServiceTypes';
import Dialog from '@mui/material/Dialog';
import { Button } from 'app/components/ui/NewButton';
import { FlexDir } from 'app/styled-components/styles';
import { Verifying } from 'app/view/profile/components/Verification/Verifying';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import AlertIcon from '../../../../../public/static/newIcons/profile/Alert.svg';
import TimeIcon from '../../../../../public/static/newIcons/profile/Time.svg';
import VerificationIcon from '../../../../../public/static/newIcons/profile/Verification.svg';
import { VerificationError } from '../Verification';

interface ProfileInformationProps {
  profileData: UserProfileInfoDto;
}

export const ProfileStatus = ({ profileData }: ProfileInformationProps) => {
  const tMain = useTranslations('main');
  const tProfile = useTranslations('profile');

  const [openModal, setOpenModal] = useState(false);
  const [openModalVerifying, setOpenModalVerifying] = useState(false);

  const toggleModal = () => {
    setOpenModal(p => !p);
  };
  const toggleModalVerifying = () => {
    setOpenModalVerifying(p => !p);
  };
  const verificationStatusMap = {
    NOT_CONFIRMED: (
      <FlexDir>
        <Button size='small'>
          <VerificationIcon />
          {tMain('main_verification')}
        </Button>
      </FlexDir>
    ),
    UNDER_REVIEW: (
      <FlexDir>
        <Button variant='tertiary' size='small' onClick={toggleModalVerifying}>
          {tProfile('profile_waitingForVerification')}
          <TimeIcon />
        </Button>
      </FlexDir>
    ),
    REJECTED: (
      <FlexDir>
        <Button variant='negative' size='small' onClick={toggleModal}>
          {tProfile('profile_verificationDenied')}
          <AlertIcon />
        </Button>
      </FlexDir>
    ),
    CONFIRMED: null,
    TEST: (
      <FlexDir>
        <Button variant='tertiary' size='small' onClick={toggleModalVerifying}>
          TEST
          <TimeIcon />
        </Button>
      </FlexDir>
    ),
  };

  return (
    <>
      <FlexDir>{profileData?.status && verificationStatusMap[profileData?.status]}</FlexDir>
      <Dialog
        open={openModal}
        onClose={toggleModal}
        PaperProps={{
          sx: {
            maxWidth: '450px',
            width: '450px',
            borderRadius: '40px',
            padding: '40px',
          },
        }}>
        <VerificationError toggleModal={toggleModal} />
      </Dialog>
      <Dialog
        open={openModalVerifying}
        onClose={toggleModalVerifying}
        PaperProps={{
          sx: {
            maxWidth: '450px',
            width: '450px',
            borderRadius: '40px',
            padding: '40px',
          },
        }}>
        <Verifying toggleModal={toggleModalVerifying} />
      </Dialog>
    </>
  );
};
