import styled from '@emotion/styled';
import debounce from '@mui/utils/debounce';
import { Slider, SliderButtons } from 'app/components/Slider';
import SearchInput from 'app/components/ui/Inputs/SearchInput/SearchInput';
import { TMain } from 'app/global';
import { FlexDir, Text } from 'app/styled-components/styles';
import { useTranslations } from 'next-intl';
import { ChangeEvent, FC, useContext, useLayoutEffect, useMemo, useState } from 'react';
import { BarcodesDefaultCtx } from '../context/BarcodesDefaultContext';
import { BarcodeInfoDtoPage } from '@/types/DeliveryAndSupply';
import { useIsSafari } from 'app/hooks/browserDetection';

export const CountSliderItems = styled.div<{ active: boolean; isSafari: boolean }>`
  height: 18px;
  background-color: ${({ active }) => (active ? '#50528C' : '#50528C')};
  color: ${({ active }) => (active ? '#fff' : '#fff')};
  font-weight: ${({ isSafari }) => 500};
  padding: 2px 8px;
  align-items: center;
  font-size: 12px;
  justify-content: center;
  min-width: 25px;
  display: flex;
  border-radius: 27px;
`;

const filteredButtons = (
  t: (key: keyof TMain['main']) => string,
  active: number,
  notGluedCount: number,
  gluedCount: number,
  isSafari: boolean,
): SliderButtons[] => [
  {
    id: 0,
    title: t('main_notGlued'),
    iconPosition: 'RIGHT',
    icon: (
      <CountSliderItems active={active === 0} isSafari={isSafari}>
        {notGluedCount}
      </CountSliderItems>
    ),
    disabled: notGluedCount === 0,
  },
  {
    id: 1,
    title: t('main_glued'),
    icon: (
      <CountSliderItems active={active === 1} isSafari={isSafari}>
        {gluedCount}
      </CountSliderItems>
    ),
    iconPosition: 'RIGHT',
    disabled: gluedCount === 0,
  },
];

interface IBarcodesFilters {
  data?: BarcodeInfoDtoPage;
}

export const BarcodesFilters: FC<IBarcodesFilters> = ({ data }) => {
  const tMain = useTranslations('main');
  const isSafari = useIsSafari();

  const { activeTab, setActiveTab, setSearchValue } = useContext(BarcodesDefaultCtx);

  const [value, setValue] = useState('');
  const setDebouncedSearchText = useMemo(() => {
    return debounce((text: string) => setSearchValue(text), 800);
  }, [setSearchValue]);

  const changeInputHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const numericValue = e.currentTarget.value.replace(/\D/g, '');
    setValue(numericValue);
    setDebouncedSearchText(numericValue);
  };

  const notGluedCount = data?.notGluedQuantity ?? 0;
  const gluedCount = data?.gluedQuantity ?? 0;
  useLayoutEffect(() => {
    data?.notGluedQuantity === 0 ? setActiveTab(1) : setActiveTab(0);
  }, [data]);
  return (
    <>
      <FlexDir width='100%' justifyContent='space-between' alignItems='center'>
        <Text fontSize='20px' lineHeight='24px' fontWeight={500}>
          {tMain('main_barcodesDeliveries')}
        </Text>
        <FlexDir width='283px'>
          <Slider
            buttons={filteredButtons(tMain, activeTab, notGluedCount, gluedCount, isSafari)}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            layoutOptions={{
              activeBackgroundColor: '#fff',
              backgroundColor: '#F1F1F6',
              tabTextActiveColor: '#fff',
              tabTextColor: '#50528C',
            }}
          />
        </FlexDir>
      </FlexDir>
      <FlexDir gap='12px' width='100%'>
        <SearchInput
          widthWrapper='100%'
          width='100%'
          height='48px'
          border='1px solid #EAEAEF'
          searchValue={value}
          changeInputSearch={changeInputHandler}
        />
      </FlexDir>
    </>
  );
};
