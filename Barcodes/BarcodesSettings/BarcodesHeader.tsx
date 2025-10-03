import { FC, useContext, useEffect, useRef, useState } from 'react';
import { FlexDir, Text } from 'app/styled-components/styles';
import ArrowLeftIcon from 'public/static/newIcons/barcodes/Arrow.svg';
import { TooltipWithIcon } from 'app/components/ui';
import { Button } from 'app/components/ui/NewButton';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useLazyQuery } from 'app/api/graphqlApiRequests/useLazyQuery';
import { getHeaders } from 'app/utils/getHeaders';
import { BarcodeDto, BarcodeInfoDtoPage } from '@/types/DeliveryAndSupply';
import { downloadBlobFile } from 'app/utils/downloadBlobFile';
import { CircularProgress } from '@mui/material';
import { BarcodesDefaultCtx } from 'app/view/(root)/(logistics)/Barcodes/context/BarcodesDefaultContext';
import { StaticImport } from 'next/dist/shared/lib/get-img-props';
import { useReactToPrint } from 'react-to-print';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import './print.css';

interface IBarcodesHeader {
  deliveryId: string;
  data?: BarcodeInfoDtoPage;
}

export const fetchAllBarcodes = async (deliveryId: string, activeTab: boolean) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_API_URL}/logistic-service/delivery/${deliveryId}/barcode?size=10000&${activeTab ? 'isUsed=true' : 'isUsed=false'
    }`,
    {
      headers: getHeaders(),
      method: 'GET',
    },
  );

  return res.json();
};
export const BarcodesHeader: FC<IBarcodesHeader> = ({ deliveryId, data }) => {
  const tMain = useTranslations('main');
  const tDeliveries = useTranslations('deliveriesList');
  const tTooltip = useTranslations('tooltip');

  const [loading, setLoading] = useState(false);
  const [loadingPrint, setLoadingPrint] = useState(false);
  const [files, setFiles] = useState<StaticImport[]>([]);
  const [imageLoaded, setImageLoaded] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const barcodeSerial = data?.content[0]?.barcodeSerial;
  const parts = barcodeSerial?.split('-');
  const extractedNumber = parts && parts[1];

  const reactToPrintFn = useReactToPrint({
    contentRef,
    onAfterPrint: () => setFiles([]),
  });
  const { activeTab } = useContext(BarcodesDefaultCtx);
  const [downloadAllBarcodes] = useLazyQuery(() => ({
    queryKey: ['BARCODES_TABLE'],
    queryFn: () => fetchAllBarcodes(deliveryId, !!activeTab),
    staleTime: 60,
  }));

  const router = useRouter();
  const downloadAllFiles = async () => {
    setLoading(true);
    try {
      const result = await downloadAllBarcodes({});
      const allBarcodesIds = result.content.map((m: BarcodeDto) => ({ id: m.id, name: m.barcodeSerial }));
      const downloadPromises = allBarcodesIds.map((item: { name: string; id: number }) =>
        downloadBlobFile({
          fileName: `serial-${item.name}.jpeg`,
          href: `${process.env.NEXT_PUBLIC_BASE_API_URL}/logistic-service/delivery/${deliveryId}/barcode/${item.id}/qr`,
        }),
      );
      await Promise.all(downloadPromises);
    } catch (e) {
      console.warn(e);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (imageLoaded && files.length > 0) {
      reactToPrintFn();
      setImageLoaded(false);
    }
  }, [imageLoaded, files, reactToPrintFn]);
  const downloadAllFilesAndPrint = async () => {
    setLoadingPrint(true);
    try {
      const result = await downloadAllBarcodes({});
      const allBarcodesIds = result.content.map((m: BarcodeDto) => ({ id: m.id, name: m.barcodeSerial }));
      const downloadPromises = allBarcodesIds.map((item: { name: string; id: number }) =>
        fetch(`${process.env.NEXT_PUBLIC_BASE_API_URL}/logistic-service/delivery/${deliveryId}/barcode/${item.id}/qr`, {
          headers: getHeaders(),
          method: 'GET',
        }),
      );
      const responses = await Promise.all(downloadPromises);
      const blobs = await Promise.all(responses.map(res => res.blob()));
      const blobUrls = blobs.map(blob => URL.createObjectURL(blob)) as unknown as StaticImport[];
      setFiles(blobUrls);
      setImageLoaded(true);
    } catch (e) {
      console.warn(e);
    } finally {
      setLoadingPrint(false);
    }
  };
  return (
    <>
      <FlexDir justifyContent='space-between'>
        <FlexDir gap='12px' alignItems='center'>
          <FlexDir cursor='pointer' alignItems='center' onClick={() => router.back()}>
            <ArrowLeftIcon />
            <Text fontSize='24px' lineHeight='32px' fontWeight={500}>
              {tMain('main_barcodesForDelivery')} {extractedNumber || 0}
            </Text>
          </FlexDir>
          <TooltipWithIcon tooltipText={tTooltip('tooltip_pageContainsInformationAboutBarcodeStickers')} />
        </FlexDir>
        <FlexDir gap='16px'>
          <FlexDir style={{ position: 'relative', gap: '16px' }}>
            <Button variant='tertiary' size='medium' onClick={loadingPrint ? undefined : downloadAllFilesAndPrint}>
              <p style={{ opacity: loadingPrint ? 0 : 1 }}> {tMain('main_printAll')}</p>
              {loadingPrint && (
                <div style={{ position: 'absolute', top: '50%', transform: 'translateY(-40%)' }}>
                  <CircularProgress size={20} sx={{ color: '#515289' }} />
                </div>
              )}
            </Button>
            <Button size='medium' onClick={loading ? undefined : downloadAllFiles}>
              <p style={{ opacity: loading ? 0 : 1 }}>{tMain('main_downloadAll')}</p>
              {loading && (
                <div style={{ position: 'absolute', top: '50%', transform: 'translateY(-40%)' }}>
                  <CircularProgress size={20} sx={{ color: '#fff' }} />
                </div>
              )}
            </Button>
          </FlexDir>
        </FlexDir>
      </FlexDir>
      {createPortal(
        <FlexDir dir='column' alignItems='center' justifyContent='center' ref={contentRef}>
          <FlexDir dir='row' flexWrap='wrap' justifyContent='center' gap='16px'>
            {files && files.map((m, i) => <Image alt='Barcode' key={i} src={m} width={300} height={300} />)}
          </FlexDir>
        </FlexDir>,
        document.body,
      )}
    </>
  );
};
