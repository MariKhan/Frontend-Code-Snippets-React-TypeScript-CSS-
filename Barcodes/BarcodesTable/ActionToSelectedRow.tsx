import { FC, useContext, useEffect, useRef, useState } from 'react';
import { FlexDir, Text } from 'app/styled-components/styles';
import { useTranslations } from 'next-intl';
import useOutsideClick from 'app/hooks/useOutsideClick';
import { headerTableHeight } from 'app/constants';
import { ArrowLightWhiteIcon } from 'app/styled-components/NewIcons.styled';
import styled from '@emotion/styled';
import DownloadIcon from '../../../../../../public/static/newIcons/barcodes/Download.svg';
import PrinterIcon from '../../../../../../public/static/newIcons/barcodes/Printer.svg';
import { notification } from 'app/components/Notification/Notification';
import { useQueryClient } from '@tanstack/react-query';
import CheckIcon from '../../../../../../public/static/newIcons/barcodes/Check.svg';
import { useUpdateBarcodesListMutation } from 'app/store/features/deliveryFormalization/DeliveryFormalization.api';
import { BarcodesDefaultCtx } from 'app/view/(root)/(logistics)/Barcodes/context/BarcodesDefaultContext';
import { BarcodeDto } from '@/types/DeliveryAndSupply';
import { TMain } from 'app/global';
import { downloadBlobFile } from 'app/utils/downloadBlobFile';
import { getHeaders } from 'app/utils/getHeaders';
import { StaticImport } from 'next/dist/shared/lib/get-img-props';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { useReactToPrint } from 'react-to-print';
interface ActionToSelectedRowProps {
  selectedRows: string[];
  row?: BarcodeDto[];
  setSelectedRows?: (items: string[]) => void;
}

const ActionsButtonItemContainer = styled(FlexDir)`
  &:hover {
    background-color: #f5f5f8;
  }
`;

const ActionsButtonContainer = styled.div`
  width: 100%;
  height: 100%;
  pointer-events: auto;
`;

export const ActionToSelectedRow: FC<ActionToSelectedRowProps> = ({ selectedRows, row, setSelectedRows }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [files, setFiles] = useState<StaticImport[]>([]);
  const [imageLoaded, setImageLoaded] = useState(false);
  const actionMenuRef = useRef<null | HTMLDivElement>(null);
  const buttonRef = useRef<null | HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { deliveryId } = useContext(BarcodesDefaultCtx);
  const deliveryIdStr = String(deliveryId);
  const [updateBarcodesList] = useUpdateBarcodesListMutation();
  const reactToPrintFn = useReactToPrint({
    contentRef,
    onAfterPrint: () => {
      updateBarcodesList({ deliveryId: deliveryIdStr, body: selectedRowsNum })
        .unwrap()
        .then(() => {
          setSelectedRows && setSelectedRows([]);
          setFiles([]);
          queryClient.invalidateQueries({ queryKey: ['BARCODES_TABLE'] });
        });
    },
  });
  useEffect(() => {
    if (imageLoaded && files.length > 0) {
      reactToPrintFn();
      setImageLoaded(false);
    }
  }, [imageLoaded, files, reactToPrintFn]);
  const showMenuHandler = () => {
    setShowMenu(p => !p);
  };

  const selectedBarcodesIds = row
    ?.filter((m: BarcodeDto) => selectedRows.includes(String(m.id)))
    .map((m: BarcodeDto) => ({
      id: m.id,
      name: m.barcodeSerial,
    }));

  const downloadAllFiles = async () => {
    try {
      const downloadPromises = selectedBarcodesIds?.map((item: { name: string; id: number }) =>
        downloadBlobFile({
          fileName: `serial-${item.name}.jpeg`,
          href: `${process.env.NEXT_PUBLIC_BASE_API_URL}/logistic-service/delivery/${deliveryId}/barcode/${item.id}/qr`,
        }),
      );
      await Promise.all(downloadPromises!).then(() => {
        updateBarcodesList({ deliveryId: deliveryIdStr, body: selectedRowsNum })
          .unwrap()
          .then(() => {
            queryClient.invalidateQueries({ queryKey: ['BARCODES_TABLE'] });
          });
      });
      setSelectedRows && setSelectedRows([]);
    } catch (e) {
      console.warn(e);
    }
  };
  const downloadAllFilesAndPrint = async () => {
    try {
      const downloadPromises = selectedBarcodesIds?.map((item: { name: string; id: number }) =>
        fetch(`${process.env.NEXT_PUBLIC_BASE_API_URL}/logistic-service/delivery/${deliveryId}/barcode/${item.id}/qr`, {
          headers: getHeaders(),
          method: 'GET',
        }),
      );
      const responses = await Promise.all(downloadPromises!);
      const blobs = await Promise.all(responses.map(res => res.blob()));
      const blobUrls = blobs.map(blob => URL.createObjectURL(blob)) as unknown as StaticImport[];
      setFiles(blobUrls);
      setImageLoaded(true);
    } catch (e) {
      console.warn(e);
    }
  };
  useOutsideClick(actionMenuRef, () => setShowMenu(false));
  const queryClient = useQueryClient();

  const selectedRowsNum = selectedRows.map(Number);
  const tMain = useTranslations('main');
  const isUsed = row && row[0]?.isUsed;
  const handleUpdateBarcodesClick = () => {
    updateBarcodesList({ deliveryId: deliveryIdStr, body: selectedRowsNum })
      .unwrap()
      .then(() => {
        notification({
          type: 'info',
          message: tMain('main_stickersMarkedUsed'),
          position: 'bottom-right',
        });
        setTimeout(() => {
          queryClient.invalidateQueries({ queryKey: ['BARCODES_TABLE'] });
          setSelectedRows && setSelectedRows([]);
        }, 500);
      });
  };

  const actionItems = () => {
    const buttons = [
      {
        id: 1,
        title: 'main_downloadAll',
        fn: downloadAllFiles,
        icon: <DownloadIcon />,
        color: '#7F80AA',
      },
      {
        id: 2,
        title: 'main_printAll',
        fn: downloadAllFilesAndPrint,
        icon: <PrinterIcon />,
        color: '#7F80AA',
      },
    ];

    if (!isUsed) {
      return [
        ...buttons,
        {
          id: 3,
          title: 'main_markDone',
          fn: handleUpdateBarcodesClick,
          icon: <CheckIcon />,
          color: '#7F80AA',
        },
      ];
    } else return buttons;
  };

  return (
    <>
      <ActionsButtonContainer>
        <div ref={actionMenuRef}>
          <FlexDir
            width='100%'
            height={`${headerTableHeight}px`}
            style={{ cursor: 'pointer' }}
            onClick={showMenuHandler}
            bgColor='#46BC44'
            ref={buttonRef}
            alignItems='center'
            padding='0 20px'
            justifyContent='center'>
            <FlexDir>
              <Text color='#FFFFFF' fontWeight={500} fontSize='14px'>
                {tMain('supplyQueue_actionsButton_actions')}
              </Text>
              <ArrowLightWhiteIcon showMenu={showMenu} />
            </FlexDir>
          </FlexDir>
          {showMenu && (
            <FlexDir
              style={{ position: 'absolute', left: `-${Number(buttonRef.current?.offsetWidth) - 32}px` }}
              width='200px'
              padding='12px 0'
              dir='column'
              bgColor='#fff'
              border='1px solid #EAEAEF'
              borderRadius='16px'>
              {actionItems().map(f => (
                <ActionsButtonItemContainer
                  key={f.id}
                  style={{ cursor: 'pointer' }}
                  padding='10px 0 10px 20px'
                  onClick={f.fn}>
                  <FlexDir gap='8px'>
                    {f.icon}
                    <Text fontSize='15px' color={f.color}>
                      {tMain(f.title as keyof TMain['main'])}
                    </Text>
                  </FlexDir>
                </ActionsButtonItemContainer>
              ))}
            </FlexDir>
          )}
        </div>
      </ActionsButtonContainer>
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
