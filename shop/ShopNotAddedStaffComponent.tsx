import { Employee100Icon } from 'app/styled-components/NewIcons.styled';
import { FlexDir } from 'app/styled-components/styles';
import React from 'react';
import { useTranslations } from 'next-intl';
import { Heading, Paragraph } from 'app/components/ui/Typography';

const ShopNotAddedStaffComponent = () => {
  const tMain = useTranslations('main');
  return (
    <FlexDir
      dir='column'
      padding='52px 0 0 40px'
      width='340px'
      bLeft={true}
      bColor='#EAEAEF'
      justifyContent='space-between'>
      <FlexDir dir='column' alignItems='center'>
        <Employee100Icon />
        <Heading variant='h3' color='purple-800' style={{ marginBottom: '16px', paddingTop: '20px' }}>
          {tMain('shop_shopNotAddedStaffComponent_adding')}
        </Heading>
        <Paragraph variant='large' color='purple-600' style={{ textAlign: 'center' }}>
          {tMain('shop_shopNotAddedStaffComponent_addStaff')}
        </Paragraph>
      </FlexDir>
    </FlexDir>
  );
};

export default ShopNotAddedStaffComponent;
