import Contract from '@/icons/rootPage/Contract.svg';
import { Button } from 'app/components/ui/NewButton';
import { FlexDir, Text } from 'app/styled-components/styles';
import { useTranslations } from 'next-intl';

export const KnowledgeBase = () => {
  const tMain = useTranslations('main');
  return (
    <FlexDir
      dir='column'
      style={{ flex: '1 1 calc(33.3% - 20px)', minHeight: '232px' }}
      padding='20px'
      bgColor='#fff'
      borderRadius='24px'
      justifyContent='space-between'>
      <FlexDir dir='column' gap='8px'>
        <FlexDir justifyContent='space-between'>
          <Text lineHeight='24px' fontSize='20px' fontWeight={500} color='#1E2057' style={{ opacity: 0.6 }}>
            {tMain('main_knowledgeBase')}
          </Text>
          <FlexDir bgColor='#7F80AA' padding='4px 8px' borderRadius='8px'>
            <Text fontWeight={500} fontSize='12px' lineHeight='16px' color='#fff'>
              {tMain('main_comingSoon')}
            </Text>
          </FlexDir>
        </FlexDir>
        <Text
          lineHeight='20px'
          fontSize='14px'
          fontWeight={500}
          color='#7F80AA'
          style={{ maxWidth: '400px', opacity: 0.6 }}>
          {tMain('main_studyHowAllModulesServiceWork')}
        </Text>
      </FlexDir>

      <FlexDir justifyContent='space-between' alignItems='flex-end' style={{ opacity: 0.6 }}>
        <FlexDir width='127px'>
          <Button size='medium' variant='tertiary' disabled>
            {tMain('generalAccountEducation_educationCard_readMore')}
          </Button>
        </FlexDir>
        <Contract />
      </FlexDir>
    </FlexDir>
  );
};
