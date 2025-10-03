'use client';
import { Textarea, TooltipWithIcon } from 'app/components/ui';
import { ImageCropper } from 'app/components/ui/ImageUploading/ImageCropper/ImageCropper';
import InputFloatLabel from 'app/components/ui/Inputs/InputFloatLabel/InputFloatLabel';
import { useModal } from 'app/hooks/useModal';
import { useGetSingleImageByIdQuery } from 'app/store/features/ImageUpload/ImageUpload.api';
import { FlexDir } from 'app/styled-components/styles';
import { IImageState, IShopBlock } from 'app/utils/interfaces';
import { useTranslations } from 'next-intl';
import { FC, useEffect, useState } from 'react';
import { WrapperImageUpload } from '../../CompanyRegister/CompanyRegister.styled';
import { Heading, Paragraph } from 'app/components/ui/Typography';

export const ProfileCreateShopBlockDetails: FC<IShopBlock> = ({
  updateParentData,
  profileCreateShopRegisterState,
  error,
}) => {
  const tMain = useTranslations('main');
  const tCommon = useTranslations('common');
  const tTooltip = useTranslations('tooltip');

  const { isOpen, openModal, closeModal } = useModal();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [avatarFrontPhotoState, setAvatarFrontPhotoState] = useState<IImageState>({
    id: null,
  });

  useEffect(() => {
    if (profileCreateShopRegisterState?.name) {
      setName(profileCreateShopRegisterState?.name);
    }
  }, [profileCreateShopRegisterState?.name]);

  useEffect(() => {
    if (profileCreateShopRegisterState?.description) {
      setDescription(profileCreateShopRegisterState?.description);
    }
  }, [profileCreateShopRegisterState?.description]);

  useEffect(() => {
    avatarFrontPhotoState?.id
      ? updateParentData &&
        updateParentData({
          avatarId: avatarFrontPhotoState?.id,
        })
      : updateParentData &&
        updateParentData({
          avatarId: null,
        });
  }, [avatarFrontPhotoState?.id]);

  const { data: frontPhotoUrl } = useGetSingleImageByIdQuery(avatarFrontPhotoState?.id || null, {
    skip: !avatarFrontPhotoState?.id,
    refetchOnMountOrArgChange: true,
  });

  useEffect(() => {
    if (frontPhotoUrl) {
      updateParentData && updateParentData({ avatarUrl: frontPhotoUrl });
    }
  }, [frontPhotoUrl]);

  useEffect(() => {
    if (profileCreateShopRegisterState?.avatarId) {
      setAvatarFrontPhotoState({ id: profileCreateShopRegisterState?.avatarId });
    }
  }, [profileCreateShopRegisterState?.avatarId]);

  return (
    <FlexDir
      width='100%'
      bgColor='#FFF'
      padding='40px'
      borderRadius='16px'
      gap='32px'
      style={{ position: 'relative', flex: '1' }}>
      <FlexDir dir='column' width='50%'>
        <FlexDir alignItems='center' gap='12px'>
          <Heading variant='h3' color='purple-800' style={{ marginBottom: '4px' }}>
            {tMain('shop_shopCreate_stepperHeader_shopDetails_shopName')}
          </Heading>
          <TooltipWithIcon tooltipText={tTooltip('tooltip_comeUpWithOriginalNameStore')} />
        </FlexDir>
        <Paragraph variant='large' color='purple-600' style={{ marginBottom: '32px' }}>
          {tMain('shop_shopCreate_stepperHeader_shopDetails_pleaseVerifyShopData')}
        </Paragraph>

        <FlexDir dir='column' gap='16px' height='100%'>
          <InputFloatLabel
            errorLabel={error && !name ? 'Obligatory' : ''}
            border={error && !name ? '1px solid #db2323' : '1px solid #EAEAEF'}
            labelColor={error && !name ? '#db2323' : ''}
            value={name}
            onChange={e => {
              setName(e.target.value);
              updateParentData && updateParentData({ name: e.target.value });
            }}
            placeholder=' '
            label={tMain('shop_headCellsProfileShopCreate_HeadCell_name')}
          />
          <Textarea
            value={description}
            labelPaddingTop={'20px'}
            maxLength={1000}
            paddingArea='0 20px'
            heightArea='calc(100% - 45px)'
            heightWrapperArea='220px'
            placeholder=' '
            label={tCommon('common_description')}
            fontWeight={'500'}
            onChange={e => {
              setDescription(e.target.value);
              updateParentData && updateParentData({ description: e.target.value });
            }}
          />
        </FlexDir>
      </FlexDir>

      <FlexDir dir='column' width='50%'>
        <Heading variant='h3' color='purple-800' style={{ marginBottom: '4px' }}>
          {tMain('shop_shopCreate_stepperHeader_shopDetails_shopAvatar')}
        </Heading>
        <Paragraph variant='large' color='purple-600' style={{ marginBottom: '32px' }}>
          {tMain('shop_shopCreate_stepperHeader_shopDetails_shopAvatarImageUploadMinSize')}
        </Paragraph>
        <WrapperImageUpload wrapperWidth='300px' wrapperHeight='300px'>
          <ImageCropper
            isOpen={isOpen}
            openModal={openModal}
            closeModal={closeModal}
            setFile={setAvatarFrontPhotoState}
            updateParentData={updateParentData}
            avatarImageUrl={profileCreateShopRegisterState?.avatarUrl}
            isSimpleImgUpload
            entityType='shop'
            tooltipText={tTooltip('tooltip_uploadPictureThatWillHelpYouRecognize')}
          />
        </WrapperImageUpload>
      </FlexDir>
    </FlexDir>
  );
};
