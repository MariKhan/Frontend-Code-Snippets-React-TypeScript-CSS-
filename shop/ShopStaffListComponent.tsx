import { CloseLightBlue16Icon } from 'app/styled-components/NewIcons.styled';
import { FlexDir } from 'app/styled-components/styles';
import { IEmployee } from 'app/utils/interfaces';
import Image from 'next/image';
import { FC } from 'react';
import { WrapperContent } from '../CompanyRegister/CompanyRegister.styled';
import { Paragraph } from 'app/components/ui/Typography';

interface IShopStaffListComponent {
  employees: IEmployee[] | string;
  handleDeleteEmployee: (arg: any) => void;
}

const ShopStaffListComponent: FC<IShopStaffListComponent> = ({ employees, handleDeleteEmployee }) => {
  return (
    <WrapperContent>
      {(employees as IEmployee[]) ? (
        <>
          {(employees as IEmployee[])?.map((employee: IEmployee) => (
            <FlexDir key={employee.id} alignItems='center' justifyContent='space-between'>
              <FlexDir gap='8px' alignItems='center' style={{ overflow: 'hidden' }}>
                <Image
                  src={employee?.avatarLink ? employee?.avatarLink : '/static/images/User.png'}
                  alt='Avatar'
                  width={32}
                  height={32}
                  style={{ borderRadius: '50%' }}
                />
                <FlexDir dir='column' style={{ overflow: 'hidden' }}>
                  <Paragraph variant='small' ellipsis color='purple-600'>
                    {employee?.firstName || employee?.firstName ? `${employee?.firstName} ${employee?.lastName}` : ''}
                  </Paragraph>
                  <Paragraph variant='middle' ellipsis color='purple-800'>
                    {employee?.email ? employee?.email : (employee as string)}
                  </Paragraph>
                </FlexDir>
              </FlexDir>
              <FlexDir gap='2px 4px' alignItems='center'>
                <FlexDir padding='2px 4px' color='#FFF' bgColor='#7F80AA' borderRadius='8px'>
                  {employee?.role ? employee?.role : ''}
                </FlexDir>

                <CloseLightBlue16Icon onClick={() => handleDeleteEmployee(employee)} />
              </FlexDir>
            </FlexDir>
          ))}
        </>
      ) : (
        (employees as string)
      )}
    </WrapperContent>
  );
};

export default ShopStaffListComponent;
