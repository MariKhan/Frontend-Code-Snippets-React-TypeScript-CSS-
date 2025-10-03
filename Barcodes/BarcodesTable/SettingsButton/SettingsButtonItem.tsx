import { Dispatch, FC, SetStateAction } from 'react';
import { ToggleSwitch } from 'app/components/ui/ToggleSwitch/ToggleSwitch';
import { FlexDir, Text } from 'app/styled-components/styles';
import { ListDragIcon } from 'app/styled-components/NewIcons.styled';
import { hashData } from 'app/utils/hashData';
import { TableConfig } from 'app/components/NewTable/types';
import { BarcodeDto } from 'app/api/types/DeliveryAndSupply';
import styled from '@emotion/styled';

interface SettingsButtonItemProps {
  headerCellName: string;
  id: number;
  index: number;
  showTableColumnsArray: { id: number; index: number }[];
  setShowTableColumnsArray: Dispatch<SetStateAction<{ id: number; index: number }[]>>;
  config: {
    config: TableConfig<BarcodeDto>;
    setConfig: Dispatch<SetStateAction<TableConfig<BarcodeDto>>>;
  };
}

const NoSelectDiv = styled(FlexDir)`
  user-select: none;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  justify-content: space-between;
`;

export const SettingsButtonItem: FC<SettingsButtonItemProps> = ({
  headerCellName,
  id,
  index,
  showTableColumnsArray,
  setShowTableColumnsArray,
  config,
}) => {
  const onchangeCheckedHandler = () => {
    let updatedArray;
    let updatedConfig: any;

    if (showTableColumnsArray.some(item => item.id === id)) {
      updatedArray = showTableColumnsArray.filter(f => f.id !== id);
      updatedConfig = config.config.tableColumnsConfig.map(m => (m.id === id ? { ...m, showColumn: false } : m));
    } else {
      updatedArray = [...showTableColumnsArray, { id, index }];
      updatedConfig = config.config.tableColumnsConfig.map(m => (m.id === id ? { ...m, showColumn: true } : m));
    }

    setShowTableColumnsArray(updatedArray);
    localStorage.setItem('barcodesShowColumn', hashData(updatedArray, 'barcodesShowColumn'));
    config.setConfig(p => ({ ...p, tableColumnsConfig: updatedConfig }));
  };
  return (
    <NoSelectDiv>
      <FlexDir alignItems='center'>
        <ListDragIcon />
        <Text color='#50528C' fontSize='14px' fontWeight={500} key={id}>
          {headerCellName}
        </Text>
      </FlexDir>
      {id === 2 ? null : (
        <ToggleSwitch checked={showTableColumnsArray.some(item => item.id === id)} onChange={onchangeCheckedHandler} />
      )}
    </NoSelectDiv>
  );
};
