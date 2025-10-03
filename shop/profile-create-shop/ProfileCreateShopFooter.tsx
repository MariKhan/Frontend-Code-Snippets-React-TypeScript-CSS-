import { Button } from 'app/components/ui/NewButton';
import { Heading } from 'app/components/ui/Typography';
import { FlexDir } from 'app/styled-components/styles';
import { useTranslations } from 'next-intl';
import { createPortal } from 'react-dom';

interface IProps {
  activeStep: number;
  handleBack: () => void;
  handleButtonClick: () => void;
  isLoading: boolean;
}

export const ProfileCreateShopFooter = ({ activeStep, handleBack, handleButtonClick, isLoading }: IProps) => {
  const tMain = useTranslations('main');
  const tCommon = useTranslations('common');
  const mainElement = document.querySelector('main');

  return createPortal(
    <FlexDir padding='0 20px' alignItems='center' height='84px' style={{ position: 'sticky', bottom: 0 }}>
      <FlexDir
        justifyContent='space-between'
        height='100%'
        padding='0 40px'
        alignItems='center'
        borderRadius='20px 20px 0 0'
        width='100%'
        bgColor='#fff'
        border='1px solid #eaeaef'>
        <FlexDir gap='6px' alignItems='center'>
          <Heading variant='h6' color='purple-800'>
            {tMain('main_checkCorrectlyFieldData')}
          </Heading>
        </FlexDir>
        <FlexDir gap='24px'>
          {activeStep !== 0 && (
            <Button variant='tertiary' size='medium' onClick={handleBack}>
              {tCommon('common_back')}
            </Button>
          )}
          <Button variant='secondary' size='medium' onClick={handleButtonClick} isLoading={isLoading}>
            {tCommon('common_nextStep')}
          </Button>
        </FlexDir>
      </FlexDir>
    </FlexDir>,
    mainElement ? mainElement : document.body,
  );
};
