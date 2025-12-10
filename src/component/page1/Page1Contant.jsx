import React from 'react'
import LeftContant from './LeftContant'
import RightContant from './RightContant'

const Page1Contant = (props) => {
  console.log(props.users)

  return (
    <div className='pb-8 pt-6 flex items-center gap-10 h-[90vh] px-18'>
        <LeftContant/>
        <RightContant users={props.users}/>
         
    </div>
  )
}

export default Page1Contant