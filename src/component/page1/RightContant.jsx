import React from 'react'
import 'remixicon/fonts/remixicon.css'
import RightCard from './RightCard'

const RightContant = (props) => {
  console.log(props.users)
  return (
    <div id='right' className='h-full rounded-4xl flex overflow-auto flex-nowrap gap-8  w-2/3 p-6 '>
       {props.users.map(function(elem, idx) {

        return <RightCard key={idx} id={idx} img={elem.img} tag={elem.tag}  />
       })}
    </div>
  )
}

export default RightContant