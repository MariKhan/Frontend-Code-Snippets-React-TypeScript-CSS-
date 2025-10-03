import { BarcodeDto } from 'app/api/types/DeliveryAndSupply';
import { TableConfig } from 'app/components/NewTable/types';
import { rowNestedTableHeight } from 'app/constants';
import { TDeliveries, TMain, TTables } from 'app/global';
import { ActionToSelectedRow } from './ActionToSelectedRow';
import { ArrowRenderers } from './BarcodesTableRenderers/arrowRenderers';
import { BarcodeIdRenderer } from './BarcodesTableRenderers/barcodeIdRenderer';
import { BarcodeStatusRenderer } from './BarcodesTableRenderers/barcodeStatusRenderer';
import { CheckboxRenderer } from './BarcodesTableRenderers/checkboxRenderer';
import { MenuRenderer } from './BarcodesTableRenderers/menuRenderer';
import { QuantityRenderer } from './BarcodesTableRenderers/quantityRenderer';
import { TransportationPlaceRenderer } from './BarcodesTableRenderers/transportationPlaceRenderer';
import { TypeAndViewRenderer } from './BarcodesTableRenderers/typeAndViewRenderer';
import { NoElementsContent } from './NoElementsContent';
import { NoSearchContent } from './NoSearchContent';
import { ShowBlockOnHoverRow } from './ShowBlockOnHoverRow';

export const tableConfig = (args: {
  deliveryId: string;
  rowsCountNum: number;
  tTables: (key: keyof TTables['tableColumnNames']) => string;
  tMain: (key: keyof TMain['main']) => string;
  tDeliveries: (key: keyof TDeliveries['deliveriesList']) => string;
}): TableConfig<BarcodeDto> => ({
  urlToTableData: `${process.env.NEXT_PUBLIC_BASE_API_URL}/logistic-service/delivery/${args.deliveryId}/barcode`,
  tableKey: 'BARCODES_TABLE',
  fetchRowCount: args.rowsCountNum,
  rowHeight: rowNestedTableHeight,
  searchKey: 'cargoNum',
  actionsToSelectedRows: ActionToSelectedRow,
  showSelectAllCheckbox: true,
  noSearchContent: <NoSearchContent />,
  noElementsContent: <NoElementsContent deliveryId={args.deliveryId} />,
  showBlockOnHover: {
    showBlockOnHoverComponent: ShowBlockOnHoverRow,
    offsetRight: '120px',
  },
  tableColumnsConfig: [
    {
      id: 1,
      headerCellName: ' ',
      key: 'checkbox',
      render: ({ isUsed, id }, { selectedRows, selectedRowsHandler }) => (
        <CheckboxRenderer
          rowId={Number(id)}
          isUsed={isUsed}
          selectedRows={selectedRows}
          selectedRowsHandler={selectedRowsHandler}
        />
      ),
      width: '60px',
      showColumn: true,
    },
    {
      id: 2,
      render: ({ barcodeSerial }) => <BarcodeIdRenderer barcodeSerial={barcodeSerial} />,
      headerCellName: args.tTables('table_barcodeId'),
      width: '200px',
      showColumn: true,
    },

    {
      id: 4,
      render: ({ cargoPlaceNum }) => <TransportationPlaceRenderer cargoPlaceNum={cargoPlaceNum} />,
      headerCellName: args.tMain('main_cargoPlace'),
      width: '230px',
      showColumn: true,
    },
    {
      id: 5,
      render: ({ quantityCards, quantityProducts }) => (
        <QuantityRenderer quantityCards={quantityCards} quantityProducts={quantityProducts} />
      ),
      headerCellName: args.tMain('addPhoto_infoBlockQuantity'),
      width: '230px',
      showColumn: true,
    },
    {
      id: 6,
      render: ({ isUsed }) => <BarcodeStatusRenderer isUsed={isUsed} />,
      headerCellName: args.tTables('table_barcodeStatus'),
      width: '150px',
      showColumn: true,
    },
    {
      id: 7,
      render: ({ transportType }) => <TypeAndViewRenderer transportType={transportType} />,
      headerCellName: args.tDeliveries('deliveries_typeAndView'),
      width: '200px',
      showColumn: true,
    },
    {
      id: 13,
      render: ({ id }) => <ArrowRenderers cargoPlaceNum={id} deliveryId={args.deliveryId} />,
      headerCellName: '',
      width: '60px',
      showColumn: true,
      sticky: true,
    },
    {
      id: 14,
      key: 'settings',
      sticky: true,
      render: row => {
        return <MenuRenderer row={row} deliveryId={+args.deliveryId} />;
      },
      headerCellName: '',
      width: '60px',
      showColumn: true,
      showHoverBlock: true,
    },
  ],
});
