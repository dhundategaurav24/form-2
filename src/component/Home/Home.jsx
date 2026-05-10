import { Button, DatePicker, Flex, HStack } from '@chakra-ui/react'
import { Dropdown, Pagination, Space } from 'antd'

import React from 'react'

// const Home = () => {
//   return (
    // <div>
    //   <h1>home page</h1>
    //   <HStack>
    //   <Button>Click me</Button>
    //   <Button>Click me</Button>
    // </HStack>
    // </div>
  
   
    // <DatePicker.Root inline width="fit-content">
    //   <DatePicker.Content unstyled>
    //     <DatePicker.View view="day">
    //       <DatePicker.Header />
    //       <DatePicker.DayTable />
    //     </DatePicker.View>
    //     <DatePicker.View view="month">
    //       <DatePicker.Header />
    //       <DatePicker.MonthTable />
    //     </DatePicker.View>
    //     <DatePicker.View view="year">
    //       <DatePicker.Header />
    //       <DatePicker.YearTable />
    //     </DatePicker.View>
    //   </DatePicker.Content>
    // </DatePicker.Root>

    
  // <Dropdown menu={{ items :[
  //   {
  //     key: '1',
  //     label:'option 1'
  //   }
  // ]}}>
  //   <a onClick={e => e.preventDefault()}>
  //     <Space>
  //       Hover me
  //       <DownOutlined />
  //     </Space>
  //   </a>
  // </Dropdown>
    
const Home = () => <Pagination defaultCurrent={1} total={50} />;
    
  // )
// }
export default Home

