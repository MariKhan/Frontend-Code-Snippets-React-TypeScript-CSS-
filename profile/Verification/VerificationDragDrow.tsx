import { withDragAndDrop } from 'app/hocs/withDragAndDrop';
import { useLazyGetImagesIdsQuery, useSendImageIdMutation } from 'app/store/features/ImageUpload/ImageUpload.api';
import { FlexDir } from 'app/styled-components/styles';
import { deepEqual } from 'app/utils/deepEqual';
import { VerificationContent } from 'app/view/profile/Verification/VerificationContent';
import Image from 'next/image';
import IdCard from 'public/static/images/ExIdCard.webp';
import { FC, memo, useCallback, useMemo, useState } from 'react';

export interface VerificationDragDrowProps {
  file?: File | null;
  setFile: (file: File | null) => void;
  updateProfileDataVerification: (data: { documentPhotoId: string | null }) => void;
  uploadError?: boolean;
  removeFileHandler?: () => void;
  isLoading?: boolean;
  error?: boolean;
}

export const VerificationDragDrow: FC<VerificationDragDrowProps> = memo(
  ({ file, setFile, updateProfileDataVerification, error }) => {
    const [uploadError, setUploadError] = useState(false);
    const [getImage] = useLazyGetImagesIdsQuery();
    const [sendFile, { isLoading }] = useSendImageIdMutation();

    const handleFileError = useCallback(
      (err: Error) => {
        updateProfileDataVerification({ documentPhotoId: null });
        setUploadError(true);
      },
      [updateProfileDataVerification],
    );

    const handleRemoveFile = useCallback(() => {
      setFile(null);
      updateProfileDataVerification({ documentPhotoId: null });
    }, [setFile, updateProfileDataVerification]);

    const handleSendFile = useCallback(
      (acceptedFiles: File[]) => {
        if (!acceptedFiles.length) return;

        const file = acceptedFiles[0];
        setFile(file);

        const formData = new FormData();
        formData.append('files', file);

        sendFile(formData)
          .unwrap()
          .then(ids => {
            const documentPhotoId = ids.join('');
            setUploadError(false);

            getImage(documentPhotoId)
              .unwrap()
              .then(() => setUploadError(false))
              .catch(() => setUploadError(true));

            updateProfileDataVerification({ documentPhotoId });
          })
          .catch(handleFileError);
      },
      [sendFile, getImage, setFile, updateProfileDataVerification, handleFileError],
    );

    const UploadAreaWithDragAndDrop = useMemo(
      () =>
        withDragAndDrop<VerificationDragDrowProps>({
          handleDrop: handleSendFile,
        })(VerificationContent),
      [handleSendFile],
    );

    return (
      <FlexDir dir='column' gap='16px' width='45%' height='100%' style={{ overflow: 'hidden' }}>
        <UploadAreaWithDragAndDrop
          isLoading={isLoading}
          file={file}
          removeFileHandler={handleRemoveFile}
          uploadError={uploadError}
          updateProfileDataVerification={updateProfileDataVerification}
          error={error}
          setFile={setFile}
        />
        <Image src={IdCard} alt='Example ID Card' height={0} width={0} style={{ width: '100%', height: '47%' }} />
      </FlexDir>
    );
  },
  deepEqual,
);
