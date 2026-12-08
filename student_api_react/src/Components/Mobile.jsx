/*import React from 'react'

function Mobile(data) {
    console.log(data);
  return (
    <div>
        <h2>This is Mobile Page</h2>
        <p>Mobile: {data.mobile}</p>
    </div>
  )
}

export default Mobile*/
import React, { useContext } from 'react'
import { MobileContext } from './MobileContext'

function Mobile() {
    const mobile = useContext(MobileContext);
    console.log(mobile);
  return (
    <>
    <h2>Mobile</h2>

    <h2>Mobile: {mobile}</h2>
    </>
  )
}
export default Mobile