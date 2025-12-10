import React from 'react'
import Page1 from './component/page1/Page1'
import Page2 from './component/page2/page2'
import Page1Contant from './component/page1/Page1Contant'

const App = () => {

  const users = [
    {
      img:'https://images.unsplash.com/photo-1633605435219-654abe70d37e?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      tag:'Satisfied',
    },
    {
      img:'https://images.unsplash.com/photo-1545184180-25d471fe75eb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      tag:'Satisfied',
    },
        {
      img:'https://images.unsplash.com/photo-1582558529483-4cec1ba65d0d?q=80&w=2127&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      tag:'Underserved',
    }
  ]

  return (
    <div >
      <Page1  users={users}/>
      <Page2 />
      
    </div>
  )
}

export default App