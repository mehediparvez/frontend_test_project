import React from 'react';
import Button from '../component/Button';
import TextBlock from '../component/TextBlock';
import PillContainer from '../component/PillContainer';

function Component1(){
  return (
    <div className='space-y-[30px] flex-shrink-0'>
      <TextBlock />
      <PillContainer />
      <Button label="Lorem Ipsum" color="#F9B800" />
    </div>
  );
}

export default Component1;