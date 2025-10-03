'use client';
import { ToggleSwitch } from 'app/components/ui';
import InputFloatLabel from 'app/components/ui/Inputs/InputFloatLabel/InputFloatLabel';
import { VerticalScrollbarWithAnimation } from 'app/components/VerticalScrollbarWithAnimation';
import { useGetCompanyContactsQuery } from 'app/store/features/company/company.api';
import { useGetMessengerOptionsQuery } from 'app/store/features/lookup-services/lookup-services.api';
import { FlexDir } from 'app/styled-components/styles';
import { formatPhoneNumber, getFormattedPhone } from 'app/utils/FormatPhoneNumber';
import { handleInputChange, isValidEmail } from 'app/utils/functions';
import { IBlock, ICompanyRegisterBlockProps, Option } from 'app/utils/interfaces';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { SocialManagerComponent } from '../../CompanyRegister/SocialManagerComponent';
import { Heading, Paragraph } from 'app/components/ui/Typography';

export const ProfileCreateShopBlockContacts = ({
  updateParentData,
  state,
  checked,
  onChangeChecked,
  titleToggleSwitch,
  mainCompanyId,
  error,
}: ICompanyRegisterBlockProps) => {
  const tMain = useTranslations('main');
  const tCommon = useTranslations('common');
  const { data: messengerOptions } = useGetMessengerOptionsQuery('');
  const { data: companyContacts } = useGetCompanyContactsQuery(mainCompanyId, {
    skip: !mainCompanyId,
  });
  const parentRef = useRef<HTMLDivElement>(null);
  const [validEmail, setValidEmail] = useState(true);
  const [wrongNumberPhone, setWrongNumberPhone] = useState<boolean>(false);
  const [email, setEmail] = useState(state?.contactEmail || '');
  const [phone, setPhone] = useState(getFormattedPhone(state?.contactPhone) || '');
  const [preferredBlockId, setPreferredBlockId] = useState<string | null>(null);

  const [blocks, setBlocks] = useState<IBlock[]>(
    state.messengers || [
      {
        id: uuidv4(),
        type: { label: '', value: '' },
        socialId: '',
        main: false,
      },
    ],
  );

  const transformMessengerOptions = messengerOptions?.map((option: Option) => ({
    label: option.name,
    value: option.code,
  }));

  useEffect(() => {
    if (checked) {
      const formattedMessengersFromCompany =
        companyContacts?.messengers?.map((messenger: IBlock) => {
          const matchingOption = transformMessengerOptions?.find((option: Option) => option.value === messenger.type);

          return {
            id: uuidv4(),
            type: { label: matchingOption?.label || messenger.type, value: messenger.type },
            socialId: messenger.socialId,
            main: messenger.main,
          };
        }) || [];

      const formattedMessengersFromState =
        state?.messengers?.map((messenger: IBlock) => {
          return {
            id: uuidv4(),
            type: { label: messenger?.type?.label, value: messenger.type?.value },
            socialId: messenger.socialId,
            main: messenger.main,
          };
        }) || [];

      const combinedMessengers = [...formattedMessengersFromState, ...formattedMessengersFromCompany].filter(
        (messenger, index, self) =>
          self.findIndex(m => m.socialId === messenger.socialId && m.type.value === messenger.type.value) === index,
      );
      setBlocks(combinedMessengers);

      updateParentData &&
        updateParentData({
          contactEmail: companyContacts?.email || '',
          messengers: combinedMessengers,
          contactPhone: companyContacts?.phoneNumber || '',
          useCompanyMessenger: true,
        });
    } else {
      setEmail('');
      setPhone('');
      setBlocks([
        {
          id: uuidv4(),
          type: { label: '', value: '' },
          socialId: '',
          main: false,
        },
      ]);
      updateParentData &&
        updateParentData({
          contactEmail: state?.contactEmail || '',
          messengers: state.messengers,
          contactPhone: state?.contactPhone || '',
          useCompanyMessenger: false,
        });

      setEmail(state?.contactEmail);
      setPhone(state?.contactPhone);
      setBlocks(state.messengers);
    }
  }, [checked, companyContacts]);

  const handleEmailChange = (e: { target: { value: string } }) => {
    const newEmail = e.target.value;
    setEmail(newEmail);

    const isValid = isValidEmail(newEmail);
    setValidEmail(isValid);

    if (isValid) {
      updateParentData &&
        updateParentData({
          contactEmail: newEmail,
        });
    }
  };

  const handleMessengerChange = (id: string, messenger: any) => {
    setBlocks(prevBlocks =>
      prevBlocks.map(block => {
        const shouldUnsetMain = block.main && (!block?.socialId || !messenger?.label);
        if (shouldUnsetMain) {
          setPreferredBlockId(null);
        }
        return block.id === id ? { ...block, type: messenger, main: shouldUnsetMain ? false : block.main } : block;
      }),
    );
  };

  const handleSocialIdChange = (id: string, value: string) => {
    setBlocks(prevBlocks => {
      const updatedBlocks = prevBlocks.map(block => {
        const shouldUnsetMain = block.main && (!value || !block?.type?.label);
        if (shouldUnsetMain) {
          setPreferredBlockId(null);
        }
        return block.id === id ? { ...block, socialId: value, main: shouldUnsetMain ? false : block.main } : block;
      });
      updateParentData &&
        updateParentData({
          messengers: updatedBlocks,
        });
      return updatedBlocks;
    });
  };

  const addBlock = () => {
    setBlocks(prevBlocks => [
      ...prevBlocks,
      {
        id: uuidv4(),
        type: { label: '', value: '' },
        socialId: '',
        main: false,
      },
    ]);
  };

  const removeBlock = (id: string) => {
    const newBlocks = blocks.filter(block => block.id !== id);
    if (newBlocks.length === 1 && newBlocks[0].main === true) {
      newBlocks[0].main = false;
    }
    setBlocks(newBlocks);
    updateParentData &&
      updateParentData({
        messengers: newBlocks,
      });
  };

  const onChangePhoneNumber = (number: string) => {
    const formattedPhone = formatPhoneNumber(number);
    const cleanedNumber = number.replace(/\D/g, '');
    if (formattedPhone.length !== 19) {
      setWrongNumberPhone(true);
      setPhone(formattedPhone);
      state.contactPhone &&
        updateParentData &&
        updateParentData({
          contactPhone: '',
        });
    } else {
      setWrongNumberPhone(false);
      handleInputChange(cleanedNumber, setPhone, updateParentData, 'contactPhone');
      setPhone(formattedPhone);
    }
  };

  const blurPhoneHide = phone === '+(86) ' || phone === '+(86)';
  const handleFocus = () => {
    if (!phone) {
      setPhone('+(86) ');
    }
  };
  const handleBlur = () => {
    if (blurPhoneHide) {
      setPhone('');
    }
  };
  const handleInputMouseDown = (event: React.ChangeEvent<HTMLInputElement>) => {
    const maskLength = 6;
    const selectionStart = event && event?.target?.selectionStart;
    if (Number(selectionStart) < maskLength) {
      event.preventDefault();
      event.target.setSelectionRange(maskLength, maskLength);
    }
  };

  const handleMainMessengerChange = (id: string | null) => {
    setBlocks(prevBlocks => {
      const updatedBlocks = prevBlocks.map(block => ({
        ...block,
        main: block.id === id,
      }));
      if (updateParentData) {
        updateParentData({
          messengers: updatedBlocks,
        });
      }
      return updatedBlocks;
    });
  };

  return (
    <FlexDir width='100%' bgColor='#FFF' padding='40px' borderRadius='16px' style={{ position: 'relative', flex: '1' }}>
      <VerticalScrollbarWithAnimation scrollableRef={parentRef}>
        <FlexDir dir='column'>
          <div>
            <Heading variant='h3' style={{ marginBottom: '4px' }}>
              {tCommon('common_contactsBlock_contactsTitle')}
            </Heading>
            <Paragraph variant='large' color='purple-600' style={{ marginBottom: '12px' }}>
              {tMain('shop_profileCreateShopBlockContacts_contacts')}{' '}
            </Paragraph>

            {titleToggleSwitch && (
              <FlexDir alignItems='center' gap='12px' mb='20px'>
                <Paragraph variant='small' color='purple-600'>
                  {titleToggleSwitch}
                </Paragraph>
                <ToggleSwitch checked={checked as boolean} onChange={onChangeChecked} />
              </FlexDir>
            )}

            <InputFloatLabel
              labelColor={error && !validEmail ? '#db2323' : ''}
              border={error && !validEmail ? '1px solid #db2323' : '1px solid #EAEAEF'}
              errorLabel={
                error && (!validEmail || !email) ? (!email ? tMain('main_obligatory') : tMain('main_invalidEmail')) : ''
              }
              value={checked ? companyContacts?.email : email}
              onChange={handleEmailChange}
              placeholder=' '
              label={tMain('companyInfoContactsBlock_email')}
              wrapperWidth='360px'
              mb='16px'
              disabled={!!titleToggleSwitch && checked && !!companyContacts}
              isClearable
            />

            <InputFloatLabel
              value={checked ? getFormattedPhone(companyContacts?.phoneNumber) : getFormattedPhone(phone)}
              onChange={e => onChangePhoneNumber(e.target.value)}
              onFocus={handleFocus}
              onBlur={handleBlur}
              placeholder=' '
              label={tMain('main_phoneNumber')}
              wrapperWidth='360px'
              maxLength={19}
              labelColor={!checked && ((error && !phone) || (error && wrongNumberPhone)) ? '#db2323' : ''}
              border={
                !checked && ((error && !phone) || (error && wrongNumberPhone))
                  ? '1px solid #db2323'
                  : '1px solid #EAEAEF'
              }
              onClick={handleInputMouseDown}
              errorLabel={
                error && (!phone || wrongNumberPhone)
                  ? !phone
                    ? tMain('main_obligatory')
                    : wrongNumberPhone
                    ? tMain('main_incorrectPhoneNumberPleaseCheck')
                    : ''
                  : ''
              }
              disabled={
                !!titleToggleSwitch &&
                checked &&
                (!!companyContacts?.phoneNumber || companyContacts?.phoneNumber === null)
              }
            />
          </div>
          <SocialManagerComponent
            blocks={blocks}
            messengerOptions={transformMessengerOptions}
            handleMessengerChange={handleMessengerChange}
            handleSocialIdChange={handleSocialIdChange}
            addBlock={addBlock}
            removeBlock={removeBlock}
            wrapperHeight='100%'
            isDisabled={false}
            handleMainMessengerChange={handleMainMessengerChange}
            setPreferredBlockId={setPreferredBlockId}
            preferredBlockId={preferredBlockId}
            setBlocks={setBlocks}
            updateParentData={updateParentData}
          />
        </FlexDir>
      </VerticalScrollbarWithAnimation>
    </FlexDir>
  );
};
