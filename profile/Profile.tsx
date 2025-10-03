'use client';
import { useEffect, useState } from 'react';
import { FlexDir } from 'app/styled-components/styles';
import { useGetUserProfileDataQuery } from 'app/store/features/profile/profile.api';
import { UserProfileInfoDto } from '@/types/userServiceTypes';
import { Spinner } from 'app/components/ui/Spinners';
import { ProfileHeader } from './components';
import { ProfileInformation } from './components/InformationBlock';
import { ProfilePosition } from './components/PositionBlock';

export const Profile = () => {
  const [userProfileData, setUserProfileData] = useState<UserProfileInfoDto>({
    id: 0,
    firstName: '',
    lastName: '',
    createdAt: '',
    birthDate: '',
    country: '',
    phone: '',
    email: '',
    // @ts-ignore
    status: 'CONFIRMED' || 'NOT_CONFIRMED' || 'UNDER_REVIEW' || 'REJECTED',
    avatarLink: '',
    // @ts-ignore
    role: 'USER' || 'ADMIN' || 'SUPPORT' || 'REFERRAL',
  });

  const {
    data: profileData,
    isLoading: isProfileDataLoading,
    refetch: refetchProfileData,
  } = useGetUserProfileDataQuery('');

  const [isEdit, setIsEdit] = useState(false);
  const [editOnlyPhoto, setEditOnlyPhoto] = useState(false);

  useEffect(() => {
    if (profileData) {
      setUserProfileData({
        id: profileData.id,
        role: profileData.role,
        status: profileData.status,
        firstName: profileData.firstName,
        lastName: profileData.lastName,
        birthDate: profileData.birthDate,
        country: profileData.country,
        phone: profileData.phone,
        email: profileData.email,
        avatarLink: profileData.avatarLink,
        createdAt: profileData.createdAt,
      });
    }
  }, [profileData]);

  const updateUserProfileDataFields = (fields: Partial<UserProfileInfoDto>) => {
    setUserProfileData((prev: UserProfileInfoDto) => ({
      ...prev,
      ...fields,
    }));
  };

  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null;

    const startPolling = () => {
      intervalId = setInterval(() => {
        refetchProfileData();
      }, 1000);
    };
    if (!userProfileData.avatarLink) {
      startPolling();
    }
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [userProfileData.avatarLink, refetchProfileData]);

  return (
    <>
      {profileData ? (
        <>
          <ProfileHeader
            isEdit={isEdit}
            setIsEdit={setIsEdit}
            userProfileData={userProfileData}
            profileData={profileData}
            setEditOnlyPhoto={setEditOnlyPhoto}
          />
          <FlexDir gap='20px' height='100%'>
            <ProfileInformation
              isEdit={isEdit}
              setIsEdit={setIsEdit}
              editOnlyPhoto={editOnlyPhoto}
              userProfileData={userProfileData}
              setUserProfileData={setUserProfileData}
              updateUserProfileDataFields={updateUserProfileDataFields}
              profileData={profileData}
              isProfileDataLoading={isProfileDataLoading}
              refetchProfileData={refetchProfileData}
            />
            <ProfilePosition />
          </FlexDir>
        </>
      ) : (
        <Spinner />
      )}
    </>
  );
};
