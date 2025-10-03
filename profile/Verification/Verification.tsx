'use client';
import { Grid, Skeleton } from '@mui/material';
import Box from '@mui/material/Box';
import { DatePicker } from 'app/components/DatePicker';
import InputFloatLabel from 'app/components/ui/Inputs/InputFloatLabel/InputFloatLabel';
import { Button } from 'app/components/ui/NewButton';
import { settingsPagePaths } from 'app/constants/pagePaths';
import { useGetUserCredentialsQuery, useValidateProfileDataMutation } from 'app/store/features/profile/profile.api';
import { FlexDir, Text } from 'app/styled-components/styles';
import { IVerificationPageState } from 'app/utils/interfaces';
import { VerificationDragDrow } from 'app/view/profile/Verification/VerificationDragDrow';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useReducer, useState } from 'react';
import ArrowLeftIcon from '../../../../public/static/newIcons/profile/ArrowLeft.svg';
import { VerificationSuccessfully } from './components';

type VerificationAction =
  | { type: 'SET_INITIAL_DATA'; payload: Partial<IVerificationPageState> }
  | { type: 'UPDATE_FIELD'; payload: Partial<IVerificationPageState> }
  | { type: 'RESET' };

function verificationReducer(state: IVerificationPageState, action: VerificationAction): IVerificationPageState {
  switch (action.type) {
    case 'SET_INITIAL_DATA':
      return { ...state, ...action.payload };
    case 'UPDATE_FIELD':
      return { ...state, ...action.payload };
    case 'RESET':
      return {
        firstName: '',
        lastName: '',
        birthDate: '',
        credentialNumber: null,
        documentPhotoId: null,
      };
    default:
      return state;
  }
}

export const Verification = () => {
  const tMain = useTranslations('main');
  const tCommon = useTranslations('common');
  const tAdmin = useTranslations('admin');
  const tProfile = useTranslations('profile');
  const router = useRouter();
  const { data: userCredentialsData = {}, isLoading: userCredentialsDataIsLoading } = useGetUserCredentialsQuery('');

  const [verifyProfileData, { isLoading }] = useValidateProfileDataMutation();
  const [ownerIdCardFile, setOwnerIdCardFile] = useState<File | null>(null);
  const [error, setError] = useState<boolean>(false);
  const [errorInput, setErrorInput] = useState<boolean>(false);
  const [errorInputCredentialNumber, setErrorInputCredentialNumber] = useState<boolean>(false);
  const [updatingDataAfterRejected, setUpdatingDataAfterRejected] = useState<boolean>(false);

  const [profileDataVerification, dispatch] = useReducer(verificationReducer, {
    firstName: '',
    lastName: '',
    birthDate: '',
    credentialNumber: null,
    documentPhotoId: null,
  });

  useEffect(() => {
    if (userCredentialsData) {
      dispatch({
        type: 'SET_INITIAL_DATA',
        payload: {
          firstName: userCredentialsData.firstName,
          lastName: userCredentialsData.lastName,
          birthDate: userCredentialsData.birthDate ? new Date(userCredentialsData.birthDate) : '',
          credentialNumber: userCredentialsData.credentialNumber,
          documentPhotoId: userCredentialsData.passportFrontPhotoId,
        },
      });
    }
  }, [userCredentialsData]);

  const updateProfileDataVerification = useCallback((fields: Partial<IVerificationPageState>) => {
    dispatch({ type: 'UPDATE_FIELD', payload: fields });
  }, []);

  const currentDate = new Date();
  const eighteenYearsAgo = new Date(currentDate.getFullYear() - 18, currentDate.getMonth(), currentDate.getDate());
  const checkCondition = useMemo(
    () =>
      !profileDataVerification.firstName ||
      !profileDataVerification.credentialNumber ||
      !profileDataVerification.birthDate,
    [profileDataVerification],
  );

  const handleSubmit = () => {
    setErrorInput(false);
    setError(false);

    let hasError = false;

    if (checkCondition) {
      setErrorInput(true);
      hasError = true;
    }

    if (!profileDataVerification.credentialNumber || errorInputCredentialNumber) {
      setErrorInput(true);
      hasError = true;
    }

    if (!profileDataVerification.documentPhotoId || !ownerIdCardFile) {
      setError(true);
      hasError = true;
    }

    if (hasError) {
      return;
    }

    verifyProfileData(profileDataVerification)
      .unwrap()
      .then(() => {
        router.push(settingsPagePaths.PROFILE);
      });
  };

  return (
    <>
      <FlexDir justifyContent='space-between' alignItems='center' mb='20px'>
        <FlexDir alignItems='center' mr='12px' onClick={() => router.back()} style={{ cursor: 'pointer' }}>
          <ArrowLeftIcon />
          <Text fontSize='24px' lineHeight='30px' fontWeight={500}>
            {tMain('main_verification')}
          </Text>
        </FlexDir>
        <FlexDir>
          {(userCredentialsData?.status === 'NOT_CONFIRMED' || userCredentialsData?.status === 'REJECTED') && (
            <Button size='medium' onClick={handleSubmit} isLoading={isLoading}>
              {tProfile('profile_sendApplication')}
            </Button>
          )}
        </FlexDir>
      </FlexDir>
      {userCredentialsDataIsLoading ? (
        <Box sx={{ padding: '20px' }}>
          <Skeleton variant='rectangular' width='100%' height={100} sx={{ mb: 2 }} />
          <Grid container spacing={4}>
            <Grid item xs={12} sm={6}>
              <Skeleton variant='text' width='50%' height={50} />
              <Skeleton variant='rectangular' width='100%' height={300} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Skeleton variant='text' width='50%' height={50} />
              <Skeleton variant='rectangular' width='100%' height={300} />
            </Grid>
          </Grid>
        </Box>
      ) : (
        <FlexDir bgColor='#fff' padding='40px' borderRadius='24px' height='100%' gap='32px'>
          {userCredentialsData?.status === 'NOT_CONFIRMED' ||
          (userCredentialsData?.status === 'REJECTED' && updatingDataAfterRejected) ? (
            <>
              <FlexDir dir='column' width='50%'>
                <Text fontSize='20px' lineHeight='24px' fontWeight={500} mb='4px'>
                  {tProfile('profile_personalInformation')}
                </Text>
                <Text fontSize='16px' lineHeight='24px' fontWeight={500} color='#7F80AA' mb='16px'>
                  {tProfile('profile_fillFieldsWithPersonalData')}
                </Text>
                <FlexDir gap='16px' dir='column'>
                  <FlexDir gap='16px'>
                    <InputFloatLabel
                      placeholder=' '
                      label={tAdmin('admins_addAdminCard_firstName')}
                      value={profileDataVerification.firstName}
                      onChange={e => updateProfileDataVerification({ firstName: e.target.value })}
                      errorLabel={errorInput && !profileDataVerification.firstName ? 'Obligatory' : ''}
                      border={errorInput && !profileDataVerification.firstName ? '1px solid #db2323' : ''}
                      labelColor={errorInput && !profileDataVerification.firstName ? '#db2323' : ''}
                    />
                    <InputFloatLabel
                      label={tAdmin('admins_addAdminCard_lastName')}
                      placeholder=' '
                      value={profileDataVerification.lastName}
                      onChange={e => updateProfileDataVerification({ lastName: e.target.value })}
                      errorLabel={errorInput && !profileDataVerification.lastName ? 'Obligatory' : ''}
                      border={errorInput && !profileDataVerification.lastName ? '1px solid #db2323' : ''}
                      labelColor={errorInput && !profileDataVerification.lastName ? '#db2323' : ''}
                    />
                  </FlexDir>
                  <DatePicker
                    placeholder={tCommon('common_dateOfBirth')}
                    value={profileDataVerification.birthDate ? new Date(profileDataVerification.birthDate) : undefined}
                    onChange={newValue => updateProfileDataVerification({ birthDate: newValue })}
                    maxDate={eighteenYearsAgo}
                    errorLabel={errorInput && !profileDataVerification.birthDate ? 'Obligatory' : ''}
                    border={errorInput && !profileDataVerification.birthDate ? '1px solid #db2323' : ''}
                    labelColor={errorInput && !profileDataVerification.birthDate ? '#db2323' : ''}
                  />
                  <InputFloatLabel
                    placeholder=' '
                    errorLabel={
                      errorInput && !profileDataVerification.credentialNumber
                        ? 'Obligatory'
                        : errorInputCredentialNumber
                        ? tMain('main_pleaseEnterUpTo18Digits')
                        : ''
                    }
                    labelColor={
                      errorInput && !profileDataVerification.credentialNumber
                        ? '#db2323'
                        : errorInputCredentialNumber
                        ? '#db2323'
                        : ''
                    }
                    border={
                      errorInput && !profileDataVerification?.credentialNumber
                        ? '1px solid #db2323'
                        : errorInputCredentialNumber
                        ? '1px solid #db2323'
                        : '1px solid #EAEAEF'
                    }
                    label={tCommon('common_idCard')}
                    value={profileDataVerification.credentialNumber || ''}
                    onChange={e => {
                      const value = e.target.value.replace(/\s+/g, '');
                      const numericValue = value.replace(/\D/g, '');
                      if (/^\d*$/.test(value) && value.length <= 18) {
                        updateProfileDataVerification({
                          credentialNumber: numericValue ? String(numericValue) : null,
                        });
                      }
                    }}
                    onBlur={() => {
                      if (
                        profileDataVerification.credentialNumber &&
                        profileDataVerification.credentialNumber.length > 0 &&
                        profileDataVerification.credentialNumber.length < 18
                      ) {
                        setErrorInputCredentialNumber(true);
                      } else {
                        setErrorInputCredentialNumber(false);
                      }
                    }}
                  />
                </FlexDir>
              </FlexDir>
              <VerificationDragDrow
                updateProfileDataVerification={updateProfileDataVerification}
                file={ownerIdCardFile}
                setFile={setOwnerIdCardFile}
                error={error}
              />
            </>
          ) : (
            <VerificationSuccessfully
              userCredentialsData={userCredentialsData}
              setUpdatingDataAfterRejected={setUpdatingDataAfterRejected}
            />
          )}
        </FlexDir>
      )}
    </>
  );
};
