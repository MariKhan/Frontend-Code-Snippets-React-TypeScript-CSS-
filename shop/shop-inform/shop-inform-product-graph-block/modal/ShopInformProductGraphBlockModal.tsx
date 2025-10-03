'use client';
import { FC, useRef } from 'react';
import { ShopIcon } from 'app/styled-components/NewIcons.styled';
import { FlexDir, OverlayCentered } from 'app/styled-components/styles';
import useOutsideClick from 'app/hooks/useOutsideClick';
import { useTranslations } from 'next-intl';
import styled from '@emotion/styled';
import { css } from '@emotion/react';
import { Button } from 'app/components/ui/NewButton';
import { Heading, Paragraph } from 'app/components/ui/Typography';

interface IShopInformProductGraphBlockModal {
  isOpen: boolean;
  setOpen: (arg: boolean) => void;
  switchingShop: () => void;
}

export const Modal = styled.div<{ height: string }>`
  position: fixed;
  display: flex;
  padding: 40px;
  top: 50%;
  left: 50%;
  width: 584px;
  align-items: center;
  justify-content: space-between;
  flex-direction: column;
  background-color: #fff;
  border-radius: 40px;
  transform: translate(-50%, -50%);
  z-index: 11;

  ${({ height }) => css`
    height: ${height};
  `}
`;

export const ShopInformProductGraphBlockModal: FC<IShopInformProductGraphBlockModal> = ({
  isOpen,
  setOpen,
  switchingShop,
}) => {
  const tMain = useTranslations('main');
  const tCommon = useTranslations('common');
  const ref = useRef<HTMLDivElement>(null);
  useOutsideClick(ref, () => setOpen(false));

  return (
    <>
      {isOpen ? (
        <OverlayCentered>
          <Modal ref={ref} height='366px'>
            <FlexDir dir='column' alignItems='center' width='100%'>
              <ShopIcon />

              <Heading
                variant='h3'
                color='purple-800'
                style={{ marginBottom: '16px', paddingTop: '28px', textAlign: 'center' }}>
                {tMain('shop_switchingShop')}
              </Heading>
              <Paragraph variant='large' color='purple-600' style={{ marginBottom: '24px', textAlign: 'center' }}>
                {tMain('shop_switchingShop_paragraph')}
              </Paragraph>
            </FlexDir>

            <FlexDir gap='24px' width='100%'>
              <Button
                variant='secondary'
                onClick={() => {
                  switchingShop();
                  setOpen(false);
                }}>
                {tCommon('common_confirm')}
              </Button>

              <Button
                outlined
                onClick={() => {
                  setOpen(false);
                }}>
                {tCommon('common_cancel')}
              </Button>
            </FlexDir>
          </Modal>
        </OverlayCentered>
      ) : null}
    </>
  );
};
