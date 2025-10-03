'use client';
import { shopPagePaths } from 'app/constants/pagePaths';
import { Attention84Icon } from 'app/styled-components/NewIcons.styled';
import { FlexDir } from 'app/styled-components/styles';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { FC } from 'react';
import { Button } from 'app/components/ui/NewButton';
import { Heading, Paragraph } from 'app/components/ui/Typography';

interface IModalToBack {
  toggleModal: () => void;
}

export const ModalToBack: FC<IModalToBack> = ({ toggleModal }) => {
  const tMain = useTranslations('main');
  const tCommon = useTranslations('common');
  const router = useRouter();

  return (
    <>
      <FlexDir dir='column'>
        <FlexDir dir='column' alignItems='center' width='100%'>
          <Attention84Icon />
          <Heading
            variant='h3'
            color='purple-800'
            style={{ marginBottom: '16px', paddingTop: '28px', textAlign: 'center' }}>
            {tMain('main_closePage_desc')}
          </Heading>
          <Paragraph variant='large' color='purple-600' style={{ marginBottom: '24px', textAlign: 'center' }}>
            {tMain('main_closePage')}
          </Paragraph>
        </FlexDir>

        <FlexDir gap='24px' width='100%'>
          <Button variant='tertiary' size='big' onClick={() => router.push(shopPagePaths.ROOT)}>
            {tCommon('common_yes')}
          </Button>
          <Button variant='secondary' size='big' onClick={toggleModal}>
            {tCommon('common_no')}
          </Button>
        </FlexDir>
      </FlexDir>
    </>
  );
};
