import { FC } from 'react';
import { CheckboxStyled } from 'app/components/ui/Checkbox';
import styled from '@emotion/styled';
import { FlexDir } from 'app/styled-components/styles';

interface CheckboxRendererProps {
  rowId: number;
  isUsed: boolean;
  selectedRows: string[];
  selectedRowsHandler: (id: string) => void;
}

const AddedRowIndicator = styled.div<{ selectedRow: boolean; isUsed: boolean }>`
  height: 48px;
  width: 4px;
  border-radius: 0 4px 4px 0;
  background-color: ${({ selectedRow, isUsed }) => (isUsed ? '#46bc44' : '#EAEAEF')};
  position: absolute;
  left: 0;
  top: -15px;
  bottom: 0;
`;

const RowContainer = styled(FlexDir)`
  position: relative;
  align-items: center;
  padding-left: 25px;
`;

export const CheckboxRenderer: FC<CheckboxRendererProps> = ({ selectedRowsHandler, selectedRows, rowId, isUsed }) => {
  const isSelected = selectedRows?.includes(String(rowId));

  return (
    <RowContainer>
      <AddedRowIndicator selectedRow={isSelected} isUsed={isUsed} />
      <CheckboxStyled checked={isSelected} onChange={() => selectedRowsHandler(String(rowId))} />
    </RowContainer>
  );
};
