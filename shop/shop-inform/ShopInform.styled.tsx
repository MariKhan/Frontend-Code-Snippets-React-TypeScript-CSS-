import styled from '@emotion/styled';

export const LegendWrapper = styled.ul`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 150px;
  height: 320px;
  padding: 0 16px;
  background-color: rgba(241, 241, 246, 0.25);
  border: 1px solid rgba(234, 234, 239, 1);
  border-radius: 16px;
`;

export const LegendItem = styled.li`
  display: flex;
  padding: 10px 16px;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(234, 234, 239, 1);
  cursor: pointer;

  &:last-child {
    border-bottom: none;
    border-bottom-left-radius: 16px;
    border-bottom-right-radius: 16px;
  }
`;

export const LegendColorCircle = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-right: 8px;
`;

export const ShopEmployeesWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 12px 12px 0;
  border-bottom: 1px solid #eaeaef;

  &:last-child {
    border-bottom: none;
  }
`;
