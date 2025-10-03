'use client';
import { Button } from 'app/components/ui/NewButton';
import { CompanyIcon } from 'app/styled-components/NewIcons.styled';
import { FlexDir } from 'app/styled-components/styles';
import { useTranslations } from 'next-intl';
import { FC } from 'react';
import { Heading, Paragraph } from 'app/components/ui/Typography';

interface ICompanyAddAdminsModal {
  setOpen: (arg: boolean) => void;
  switchingCompany: () => void;
}

export const CompanyAddAdminsModal: FC<ICompanyAddAdminsModal> = ({ setOpen, switchingCompany }) => {
  const tMain = useTranslations('main');
  const tCommon = useTranslations('common');

  return (
    <>
      <FlexDir dir='column' alignItems='center' width='100%'>
        <CompanyIcon />
        <Heading
          variant='h3'
          style={{ marginBottom: '16px', paddingTop: '28px', textAlign: 'center' }}
          color='purple-800'>
          {tMain('main_switchingTheCompany')}
        </Heading>
        <Paragraph variant='large' color='purple-600' style={{ marginBottom: '24px', textAlign: 'center' }}>
          {tMain('main_toAddAnAdministratorYouMustSelectThisCompany')}
        </Paragraph>
      </FlexDir>
      <FlexDir gap='24px' width='100%'>
        <Button
          variant='secondary'
          onClick={() => {
            switchingCompany();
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
    </>
  );
};
