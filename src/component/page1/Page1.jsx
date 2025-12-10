import React from 'react'
import NavBar from './NavBar'
import Page1Contant from './Page1Contant'

const page1 = (props) => {
  console.log(props.users)

  return (
    <div className='h-full w-full bg-gray-100'>
        <NavBar/>
        <Page1Contant users={props.users} />

    </div>
  )
}

export default page1