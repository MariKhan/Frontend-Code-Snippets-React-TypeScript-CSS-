import { FC, useEffect, useRef, useState } from 'react';
import { ShowBlockOnHoverComponentProps } from 'app/components/NewTable/types';
import { FlexDir } from 'app/styled-components/styles';
import { Button } from 'app/components/ui/NewButton';
import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import { CircularProgress } from '@mui/material';
import { downloadBlobFile } from 'app/utils/downloadBlobFile';
import { getHeaders } from 'app/utils/getHeaders';
import { StaticImport } from 'next/dist/shared/lib/get-img-props';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { useReactToPrint } from 'react-to-print';
import { useUpdateBarcodeMutation } from 'app/store/features/deliveryFormalization/DeliveryFormalization.api';
import { useQueryClient } from '@tanstack/react-query';

export const ShowBlockOnHoverRow: FC<ShowBlockOnHoverComponentProps> = ({ row }) => {
  const tCommon = useTranslations('common');
  const { deliveryId } = useParams();
  const [loading, setLoading] = useState(false);
  const [loadingPrint, setLoadingPrint] = useState(false);
  const [file, setFile] = useState<StaticImport | null>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [updateBarcode] = useUpdateBarcodeMutation();
  const queryClient = useQueryClient();
  const reactToPrintFn = useReactToPrint({
    contentRef,
    onAfterPrint: () => {
      updateBarcode({ deliveryId: deliveryId, barcodeId: row.id })
        .unwrap()
        .then(() => {
          setFile(null);
          queryClient.invalidateQueries({ queryKey: ['BARCODES_TABLE'] });
        });
    },
  });
  const handleDownload = () =>
    downloadBlobFile({
      href: `${process.env.NEXT_PUBLIC_BASE_API_URL}/logistic-service/delivery/${deliveryId}/barcode/${row.id}/qr`,
      setLoading,
      fileName: `serial-${row.barcodeSerial}.jpeg`,
    }).then(() => {
      updateBarcode({ deliveryId: deliveryId, barcodeId: row.id })
        .unwrap()
        .then(() => {
          queryClient.invalidateQueries({ queryKey: ['BARCODES_TABLE'] });
        });
    });
  useEffect(() => {
    if (imageLoaded && file) {
      reactToPrintFn();
      setImageLoaded(false);
    }
  }, [imageLoaded, file, reactToPrintFn]);
  const handlePrint = async () => {
    setLoadingPrint(true);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_API_URL}/logistic-service/delivery/${deliveryId}/barcode/${row.id}/qr`,
        {
          headers: getHeaders(),
          method: 'GET',
        },
      );

      if (!response.ok) {
        console.error('Failed to fetch the image');
      }
      const blob = await response.blob();
      const image = URL.createObjectURL(blob) as unknown as StaticImport;
      setFile(image);
      setImageLoaded(true);
    } catch (error) {
      console.error('Error fetching the image:', error);
    } finally {
      setLoadingPrint(false);
    }
  };

  return (
    <>
      <FlexDir
        style={{ boxShadow: '-4px 0px 20px 0px #1E20570F', borderLeft: '1px solid #EAEAEF', flexWrap: 'nowrap' }}
        padding='0 16px'
        height='100%'
        bgColor='#fff'
        alignItems='center'
        gap='12px'>
        <Button variant='tertiary' size='small' onClick={loadingPrint ? undefined : handlePrint}>
          <p style={{ opacity: loadingPrint ? 0 : 1 }}>{tCommon('common_print')}</p>
          {loadingPrint && (
            <div style={{ position: 'absolute', top: '50%', transform: 'translateY(-45%)' }}>
              <CircularProgress size={15} sx={{ color: '#515289' }} />
            </div>
          )}
        </Button>
        <Button size='small' onClick={loading ? undefined : handleDownload}>
          <p style={{ opacity: loading ? 0 : 1 }}>{tCommon('common_download')}</p>
          {loading && (
            <div style={{ position: 'absolute', top: '50%', transform: 'translateY(-45%)' }}>
              <CircularProgress size={15} sx={{ color: '#fff' }} />
            </div>
          )}
        </Button>
      </FlexDir>
      {createPortal(
        <FlexDir dir='column' alignItems='center' justifyContent='center' ref={contentRef}>
          <FlexDir dir='row' flexWrap='wrap' justifyContent='center' gap='16px'>
            <div ref={contentRef}>{file && <Image alt='err' src={file} width={300} height={300} />}</div>
          </FlexDir>
        </FlexDir>,
        document.body,
      )}
    </>
  );
};
