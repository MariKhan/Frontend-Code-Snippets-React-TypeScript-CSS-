import styled from '@emotion/styled';
import { css } from '@emotion/react';

export const ShopCardStyled = styled.div<{ isMain?: boolean; width?: string; dir?: string }>`
  ${({ isMain, width, dir }) => css`
    display: flex;
    flex-direction: ${dir || 'column'};
    width: ${width || '304px'};
    background: #fff;
    border-radius: 20px;
    position: relative;
    transition:
      top 250ms,
      box-shadow 250ms;
    top: 0;

    :hover {
      top: -10px;
      box-shadow: 0 8px 16px 0 rgba(127, 128, 170, 0.2);
    }

    ${isMain &&
    css`
      border: 2px solid #fd6e08;
    `}
  `};
`;

export const SelectShopActive = styled.div<{ isMain?: boolean; width?: string; gap?: string; padding?: string }>`
  ${({ isMain, width, gap, padding }) => css`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: ${padding || '20px 24px'};
    border-radius: 0 0 17px 17px;
    cursor: pointer;
    width: ${width};
    gap: ${gap};

    ${isMain &&
    css`
      background-color: #fd6e08;
      height: 62px;
    `};
  `};
`;
export const SelectShopRowActive = styled.div<{ isMain?: boolean; width?: string; gap?: string; padding?: string }>`
  ${({ isMain, width, gap, padding }) => css`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: ${padding || '20px 24px'};
    border-radius: 0 17px 17px 0;
    cursor: pointer;
    width: ${width};
    gap: ${gap};

    ${isMain &&
    css`
      background-color: #fd6e08;
    `};
  `};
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
