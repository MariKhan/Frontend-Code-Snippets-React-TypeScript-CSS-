import { FC, useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import CheckCircleBlueIcon from '../../../../../../../../public/static/newIcons/barcodes/CheckCircleBlue.svg';
import CheckCircleGreenIcon from '../../../../../../../../public/static/newIcons/barcodes/CheckCircleGreen.svg';

import { FlexDir } from 'app/styled-components/styles';
import { BarcodeDto } from 'app/api/types/DeliveryAndSupply';
import { useUpdateBarcodeMutation } from 'app/store/features/deliveryFormalization/DeliveryFormalization.api';
import { useQueryClient } from '@tanstack/react-query';
import { notification } from 'app/components/Notification/Notification';

interface MenuRendererProps {
  row: BarcodeDto;
  deliveryId: number;
}

export const MenuRenderer: FC<MenuRendererProps> = ({ row, deliveryId }) => {
  const tMain = useTranslations('main');
  const queryClient = useQueryClient();

  const [updateBarcode] = useUpdateBarcodeMutation();
  const [tempIconChange, setTempIconChange] = useState<boolean>();
  useEffect(() => {
    setTempIconChange(row.isUsed);
  }, [row]);
  const handleIconClick = () => {
    setTempIconChange(!row.isUsed);
    updateBarcode({ deliveryId: deliveryId, barcodeId: row.id })
      .unwrap()
      .then(() => {
        notification({
          type: 'info',
          message: tMain('main_stickerMarkedUsed'),
          position: 'bottom-right',
        });
        setTimeout(() => {
          queryClient.invalidateQueries({ queryKey: ['BARCODES_TABLE'] });
        }, 500);
      })
      .catch(() => {
        setTempIconChange(row.isUsed);
      });
  };

  return (
    <FlexDir alignItems='center' padding='13px' gap='24px'>
      <FlexDir cursor='pointer'>
        {tempIconChange ? <CheckCircleGreenIcon /> : <CheckCircleBlueIcon onClick={handleIconClick} />}
      </FlexDir>
    </FlexDir>
  );
};
