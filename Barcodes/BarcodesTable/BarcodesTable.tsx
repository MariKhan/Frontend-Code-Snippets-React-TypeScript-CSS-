import { FC, useContext, useLayoutEffect, useState } from 'react';
import { Table } from 'app/components/NewTable';
import { BarcodesDefaultCtx } from '../context/BarcodesDefaultContext';
import { BarcodeDto } from 'app/api/types/DeliveryAndSupply';
import { TableColumnConfig, TableConfig } from 'app/components/NewTable/types';
import { tableConfig } from './BarcodesTableConfig';
import { getAndDecryptTableConfig } from 'app/utils/getAndDecryptTableConfig';
import { SettingsButton } from './SettingsButton';
import { useTranslations } from 'next-intl';
import { DeliveryInfoDto } from '@/types/LogisticServiceTypes';

interface IBarcodesTable {
  deliveryId: string;
}

export const BarcodesTable: FC<IBarcodesTable> = ({ deliveryId }) => {
  const tTables = useTranslations('tableColumnNames');
  const tMain = useTranslations('main');
  const tDeliveries = useTranslations('deliveriesList');

  const { searchValue, activeTab, setRowsCount, rowsCount } = useContext(BarcodesDefaultCtx);
  const rowsCountNum = Number(rowsCount.value);
  const [initialConfig, setInitialConfig] = useState<TableConfig<BarcodeDto>>(() =>
    tableConfig({ deliveryId, rowsCountNum, tTables, tMain, tDeliveries }),
  );

  const [filteredParams, setFilteredParams] = useState<string>('isUsed=false');

  useLayoutEffect(() => {
    const configs = getAndDecryptTableConfig<TableColumnConfig<DeliveryInfoDto>>({
      tableConfigKey: 'barcodesConfig',
      initialTableConfig: tableConfig({ deliveryId, rowsCountNum, tTables, tMain, tDeliveries }).tableColumnsConfig,
    });
    if (configs) {
      const updatedTableColumnsConfig =
        configs.parsedShowTableConfig &&
        configs?.parsedShowTableConfig.map((parsedColumn: any) => {
          const foundColumn = initialConfig.tableColumnsConfig.find(column => column.id === parsedColumn.id);
          if (foundColumn) {
            return {
              ...foundColumn,
              showColumn: parsedColumn.showColumn,
            };
          } else {
            return parsedColumn;
          }
        });
      if (updatedTableColumnsConfig) {
        setInitialConfig(prevConfig => ({
          ...prevConfig,
          tableColumnsConfig: updatedTableColumnsConfig,
        }));
      }
    }
    const showTableRowCount = localStorage.getItem('deliveriesListRowCount');
    if (showTableRowCount) {
      setRowsCount({ label: JSON.parse(showTableRowCount), value: JSON.parse(showTableRowCount) });
    }
  }, [deliveryId]);

  useLayoutEffect(() => {
    setFilteredParams(activeTab === 1 ? 'isUsed=true' : 'isUsed=false');
  }, [activeTab]);

  useLayoutEffect(() => {
    setInitialConfig(prevConfig => {
      return {
        ...prevConfig,
        fetchRowCount: rowsCountNum,
      };
    });
  }, [rowsCountNum, deliveryId, tTables, tMain, tDeliveries]);

  return (
    <>
      {initialConfig && (
        <Table
          tableConfig={initialConfig}
          searchValue={searchValue}
          filteredParams={filteredParams}
          settingsButton={<SettingsButton config={{ setConfig: setInitialConfig, config: initialConfig }} />}
        />
      )}
    </>
  );
};
