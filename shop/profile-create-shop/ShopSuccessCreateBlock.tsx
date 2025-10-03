import { Button } from 'app/components/ui/NewButton';
import { companyEmployeesPagePaths, productsPagePaths } from 'app/constants/pagePaths';
import { FlexDir } from 'app/styled-components/styles';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { WrapperIcon } from '../../Companies.styled';
import { useGetShopsQuery } from 'app/store/features/shop/shop.api';
import { Heading, Paragraph } from 'app/components/ui/Typography';

const ShopSuccessCreateBlock = ({ payload }: { payload: any }) => {
  const tMain = useTranslations('main');

  const { data } = useGetShopsQuery('');
  const router = useRouter();
  return (
    <FlexDir dir='column' pt='124px' width='100%' height='100%' alignItems='center' borderRadius='16px' bgColor='#FFF'>
      <FlexDir dir='column' alignItems='center'>
        <WrapperIcon />
        <Heading variant='h3' color='purple-800' style={{ marginBottom: '12px' }}>
          {tMain('shop_shopSuccessCreateBlock_congratulations')}
        </Heading>
        {data?.totalElements <= 1 ? (
          <Paragraph variant='large' color='purple-600' style={{ marginBottom: '48px', textAlign: 'center' }}>
            {tMain('shop_shopSuccessCreateBlock_addEmployees')}
          </Paragraph>
        ) : (
          <Paragraph variant='large' color='purple-600' style={{ marginBottom: '48px', textAlign: 'center' }}>
            {tMain('main_youHaveSuccessfullyCreatedANewStore')}
          </Paragraph>
        )}
      </FlexDir>

      <FlexDir dir='column' gap='32px' alignItems='center'>
        <FlexDir alignItems='center' gap='24px' minWidth='400px'>
          <Button onClick={() => router.push(companyEmployeesPagePaths.SHOP_EMPLOYEES)} variant='secondary'>
            {tMain('shop_shopSuccessCreateBlock_addStaff')}
          </Button>
          <Button onClick={() => router.push(productsPagePaths.CREATE_MANUALLY)} variant='secondary'>
            {tMain('main_addItems')}
          </Button>
        </FlexDir>
        <FlexDir width='220px'>
          <Button outlined onClick={() => router.push(productsPagePaths.LIST)}>
            {tMain('shop_shopSuccessCreateBlock_addLater')}
          </Button>
        </FlexDir>
      </FlexDir>
    </FlexDir>
  );
};

export default ShopSuccessCreateBlock;
