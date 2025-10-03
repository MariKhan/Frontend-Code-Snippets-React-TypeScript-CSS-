import { css } from '@emotion/react';
import styled from '@emotion/styled';

export const CompanyCardStyled = styled.div<{
  isMain?: boolean;
  viewList?: string;
}>`
  display: flex;
  flex-direction: ${({ viewList }) => (viewList === 'rowList' ? 'row' : 'column')};
  width: 100%;
  height: ${({ viewList }) => (viewList === 'rowList' ? '92px' : '345px')};
  background: #fff;
  border-radius: 20px;
  transition: transform 250ms;

  :hover {
    transform: translateY(-10px);
    box-shadow: 0 8px 16px 0 rgba(127, 128, 170, 0.2);
  }

  ${({ isMain }) =>
    isMain &&
    `
      border: 2px solid #fd6e08;
    `}
`;

export const SelectCompanyActive = styled.div<{
  isMain?: boolean;
  viewList?: string;
}>`
  display: flex;
  justify-content: ${({ viewList }) => (viewList === 'rowList' ? 'center' : 'space-between')};
  align-items: center;
  padding: 20px 24px;
  border-radius: ${({ viewList }) => (viewList === 'rowList' ? '0 16px 16px 0' : '0 0 18px 18px')};
  cursor: pointer;
  height: ${({ viewList }) => (viewList === 'rowList' ? '92px' : '64px')};
  width: ${({ viewList }) => (viewList === 'rowList' ? '200px' : '100%')};

  ${({ isMain, viewList }) =>
    isMain &&
    `
      background-color: #fd6e08;
      height: ${viewList === 'rowList' ? '90px' : '100%'};
    `}
`;

export const CustomRadio = styled.input`
  appearance: none;
  width: 16px;
  height: 16px;
  border: 1px solid #7f80aa;
  border-radius: 50%;
  background-clip: content-box;
  background-color: #f1f1f6;
  cursor: pointer;

  :checked {
    border: 1px solid #fff;
    padding: 2.5px;
    background-color: #fff;
  }
`;

export const AvatarGroup = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Avatar = styled.div<{ hasRemainQuantity?: boolean }>`
  position: relative;
  top: 2px;

  ${({ hasRemainQuantity }) =>
    hasRemainQuantity &&
    css`
      :not(:first-of-type) {
        margin-left: -10px;
      }
    `}
  :not(:last-child) {
    left: 10px;
  }

  Image {
    border: 2px solid #fff;
  }
`;
