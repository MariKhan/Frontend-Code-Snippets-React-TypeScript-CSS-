import Modal from 'app/components/Modals/Modal/Modal';
import { Button } from 'app/components/ui/NewButton';
import { productsPagePaths, shopPagePaths } from 'app/constants/pagePaths';
import { useTypedSelector } from 'app/hooks/redux';
import UseOutsideClick from 'app/hooks/useOutsideClick';
import { CheckGreenCircle62Icon, PlusCircleOpacityIcon } from 'app/styled-components/NewIcons.styled';
import { FlexDir } from 'app/styled-components/styles';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { FC, useRef } from 'react';
import { ModalCloseButton } from '../../CompanyRegister/CompanyRegister.styled';
import { Heading, Paragraph } from 'app/components/ui/Typography';

export interface IProfileCreateShopSuccAddedEmployees {
  isOpen: boolean;
  setOpen: () => void;
}

const ProfileCreateShopSuccAddedEmployees: FC<IProfileCreateShopSuccAddedEmployees> = ({ isOpen, setOpen }) => {
  const router = useRouter();
  const tMain = useTranslations('main');

  const ref = useRef<HTMLDivElement | null>(null);
  const mainShopId = useTypedSelector(state => state.profileReducer?.userInfo?.mainShopId);

  UseOutsideClick(ref, () => setOpen());
  return (
    <Modal isOpen={isOpen} justify-content='center' width='460px'>
      <ModalCloseButton onClick={setOpen} />
      <FlexDir dir='column' alignItems='center' ref={ref}>
        <CheckGreenCircle62Icon />
        <Heading
          variant='h3'
          color='purple-800'
          style={{ marginBottom: '16px', marginTop: '30px', textAlign: 'center' }}>
          {tMain('shop_profileCreateShopSuccAddedEmployees_added')}
        </Heading>
        <Paragraph variant='large' color='purple-600' style={{ marginBottom: '36px', textAlign: 'center' }}>
          {tMain('shop_profileCreateShopSuccAddedEmployees_addItemsShop')}
        </Paragraph>

        <FlexDir dir='column' gap='20px' alignItems='center' style={{ marginTop: 'auto' }}>
          <FlexDir>
            <Button icon={<PlusCircleOpacityIcon />} onClick={() => router.push(productsPagePaths.CREATE_MANUALLY)}>
              {tMain('main_addItems')}
            </Button>
          </FlexDir>

          <Button
            outlined
            onClick={() => router.push(`${shopPagePaths.SHOP_ID.replace(':shopId', String(mainShopId))}`)}>
            {tMain('shop_shopSuccessCreateBlock_addLater')}
          </Button>
        </FlexDir>
      </FlexDir>
    </Modal>
  );
};

export default ProfileCreateShopSuccAddedEmployees;
