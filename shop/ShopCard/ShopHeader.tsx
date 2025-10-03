'use client';
import { SearchInput } from 'app/components/ui';
import { shopPagePaths } from 'app/constants/pagePaths';
import { FlexDir } from 'app/styled-components/styles';
import { BadgeStyled } from 'app/view/(root)/(employees)/company/Companies.styled';
import { ShopList } from 'app/view/(root)/(employees)/company/shop/ShopCard/ShopList';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { ChangeEvent, useCallback, useMemo, useState } from 'react';
import { getHeaders } from 'app/utils/getHeaders';
import { useInfiniteQuery } from '@tanstack/react-query';
import { ScrollState } from 'react-scrollbars-custom/dist/types/types';
import { PageShopLessInfoDto } from '@/types/userServiceTypes';
import debounce from '@mui/utils/debounce';
import { Button } from 'app/components/ui/NewButton';
import { useGetCheckInfoQuery } from 'app/store/features/balance/balance.api';
import { Heading, Paragraph } from 'app/components/ui/Typography';

const getAllShopsInfinityQuery = async ({ pageParam, searchValue }: { pageParam: number; searchValue: string }) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_API_URL}/user-service/company/shops?size=25&page=${pageParam}${
      searchValue ? `&name=${searchValue}` : ''
    }`,
    {
      headers: getHeaders(),
      method: 'GET',
    },
  );
  return res.json();
};
export const ShopHeader = () => {
  const router = useRouter();
  const tCommon = useTranslations('common');
  const [searchValue, setSearchValue] = useState('');
  const [searchDebounceValue, setSearchDebounceValue] = useState('');
  const { data: checkShopStatus } = useGetCheckInfoQuery('');
  const setDebouncedSearchText = useMemo(() => {
    return debounce((text: string) => setSearchDebounceValue(text), 800);
  }, [setSearchDebounceValue]);
  const {
    data: allData,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ['ALL_SHOPS', searchDebounceValue],
    queryFn: ({ pageParam = 0 }) =>
      getAllShopsInfinityQuery({
        pageParam: pageParam as number,
        searchValue: searchDebounceValue,
      }),
    initialPageParam: 0,
    enabled: true,
    staleTime: Infinity,
    retry: false,
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.last ? undefined : allPages.length;
    },
  });
  const data =
    allData?.pages.reduce((acc, page) => {
      const filteredContent = page.content?.filter((item: { type: string }) => item && item.type !== 'TEST') || [];
      return acc.concat(filteredContent);
    }, []) || [];

  const totalElements = checkShopStatus?.isTestShop
    ? allData?.pages[0]?.totalElements - 1
    : allData?.pages[0]?.totalElements;

  const aggregatedData: PageShopLessInfoDto = {
    content: data,
    totalElements: totalElements,
    totalPages: allData?.pages[0]?.totalPages,
  };
  const onScrollHandler = (state: ScrollState) => {
    if (!hasNextPage) return;
    if (state.scrollTop + state.clientHeight >= state.scrollHeight - 180 && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  const onChangeInputHandler = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      setDebouncedSearchText(val);
      setSearchValue(val);
    },
    [setDebouncedSearchText],
  );
  return (
    <FlexDir dir='column' height='100%'>
      <FlexDir justifyContent='space-between' alignItems='center' height='52px' mb='16px'>
        <FlexDir gap='12px' alignItems='center'>
          <Heading variant='h3' color='purple-800'>
            {tCommon('common_shops')}
          </Heading>
          {!!totalElements && totalElements > 0 && (
            <BadgeStyled>
              <Paragraph variant='middle' color='white'>
                {totalElements}
              </Paragraph>
            </BadgeStyled>
          )}
        </FlexDir>
        {totalElements !== 0 && (
          <FlexDir>
            <Button size='medium' onClick={() => router.push(shopPagePaths.SHOP_CREATE)}>
              {tCommon('common_addShop')}
            </Button>
          </FlexDir>
        )}
      </FlexDir>

      <FlexDir gap='12px' mb='12px' height='48px'>
        <SearchInput
          widthWrapper='100%'
          width='100%'
          border='1px solid #EAEAEF'
          searchValue={searchValue}
          changeInputSearch={onChangeInputHandler}
        />
      </FlexDir>
      <ShopList
        isShopsLoading={isLoading}
        shops={aggregatedData}
        shopsCount={totalElements}
        onScrollHandler={onScrollHandler}
      />
    </FlexDir>
  );
};
