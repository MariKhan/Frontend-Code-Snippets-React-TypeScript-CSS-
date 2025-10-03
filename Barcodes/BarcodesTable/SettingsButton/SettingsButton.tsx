import { Dispatch, FC, SetStateAction, useContext, useState } from 'react';
import { SettingsBlue24Icon } from 'app/styled-components/NewIcons.styled';
import { FlexDir } from 'app/styled-components/styles';
import { TableConfig } from 'app/components/NewTable/types';
import { BarcodeDto } from 'app/api/types/DeliveryAndSupply';
import { BarcodesDefaultCtx } from 'app/view/(root)/(logistics)/Barcodes/context/BarcodesDefaultContext';
import { SettingsDrawerTable } from 'app/components/SettingsTableButton/SettingsDrawerTasble';

type SettingsButtonProps = {
  config: {
    config: TableConfig<BarcodeDto>;
    setConfig: Dispatch<SetStateAction<TableConfig<BarcodeDto>>>;
  };
};
export const SettingsButton: FC<SettingsButtonProps> = ({ config }) => {
  const [open, setOpen] = useState(false);
  const { setRowsCount, rowsCount } = useContext(BarcodesDefaultCtx);
  const toggleDrawerHandler = () => {
    setOpen(prevOpen => !prevOpen);
  };

  const onChangeRowHandler = (nevVal: { label: string; value: string }) => {
    setRowsCount(nevVal);
  };

  return (
    <FlexDir width='100%' height='100%' alignItems='center' justifyContent='center'>
      <SettingsBlue24Icon onClick={toggleDrawerHandler} />
      <SettingsDrawerTable
        openSettingsDrawer={open}
        setOpenSettingsDrawer={toggleDrawerHandler}
        tableConfig={config.config}
        setTableConfig={config.setConfig}
        hashDataKeys={{ columnConfig: 'barcodesConfig', showColumn: 'barcodesShowColumn' }}
        disabledItems={{ disabledDraggableItems: [2], deleteToggle: [1, 13, 14] }}
        rowsOptions={{ rowsOptionKey: 'barcodesRowCount', setRowsCount: onChangeRowHandler, rowsCount }}
      />
      {/*<Drawer*/}
      {/*  open={open}*/}
      {/*  onClose={toggleDrawerHandler}*/}
      {/*  orientation='right'*/}
      {/*  width='450px'*/}
      {/*  slots={{*/}
      {/*    headerSlot: (*/}
      {/*      <Text color='#1E2057' fontWeight={500}>*/}
      {/*        {tMain('products_tableSettings')}*/}
      {/*      </Text>*/}
      {/*    ),*/}
      {/*    bodySlot: (*/}
      {/*      <FlexDir dir='column' gap='40px'>*/}
      {/*        <FlexDir dir='column' gap='5px'>*/}
      {/*          <Text color='#50528C' fontSize='15px' fontWeight={500}>*/}
      {/*            {tMain('products_otherParameters')}*/}
      {/*          </Text>*/}
      {/*          <FlexDir alignItems='center' justifyContent='space-between'>*/}
      {/*            <Text color='#50528C' fontSize='14px' fontWeight={500}>*/}
      {/*              {tMain('products_numberOfRows')}*/}
      {/*            </Text>*/}
      {/*            <Select*/}
      {/*              height='45px'*/}
      {/*              readOnly*/}
      {/*              width='100px'*/}
      {/*              options={barcodesOptions}*/}
      {/*              value={rowsCount}*/}
      {/*              onChange={onChangeRowHandler}*/}
      {/*              hiddenRemoveIcon*/}
      {/*            />*/}
      {/*          </FlexDir>*/}
      {/*        </FlexDir>*/}
      {/*        <FlexDir dir='column' gap='12px'>*/}
      {/*          <Text color='#50528C' fontSize='15px' fontWeight={500}>*/}
      {/*            {tMain('main_displayedParameters')}*/}
      {/*          </Text>*/}
      {/*          {config?.config?.tableColumnsConfig.map((m, index) => (*/}
      {/*            <div*/}
      {/*              draggable*/}
      {/*              onDragStart={() => (dragPerson.current = index)}*/}
      {/*              onDragEnter={() => (dragOverPerson.current = index)}*/}
      {/*              onDragEnd={handleDragEnd}*/}
      {/*              onDragOver={e => e.preventDefault()}*/}
      {/*              key={m.id}>*/}
      {/*              {m.id !== 14 && m.id !== 1 && m.id !== 13 && (*/}
      {/*                <SettingsButtonItem*/}
      {/*                  headerCellName={m.headerCellName}*/}
      {/*                  id={m.id}*/}
      {/*                  index={index}*/}
      {/*                  config={config}*/}
      {/*                  showTableColumnsArray={showTableColumnsArray}*/}
      {/*                  setShowTableColumnsArray={setShowTableColumnsArray}*/}
      {/*                />*/}
      {/*              )}*/}
      {/*            </div>*/}
      {/*          ))}*/}
      {/*        </FlexDir>*/}
      {/*      </FlexDir>*/}
      {/*    ),*/}
      {/*  }}*/}
      {/*/>*/}
    </FlexDir>
  );
};
