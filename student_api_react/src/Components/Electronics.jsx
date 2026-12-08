/*import React from 'react'
import Mobile from './Mobile'

function Electronics(data) {
    console.log(data);
  return (
    <div>
        <h2>This is Electronics Page</h2>
        <Mobile mobile={data.mobile}   />
    </div>
    
  )
}

export default Electronics*/
import React from 'react'
import Mobile from './Mobile'

function Electronics() {
  return (
    <div>Electronics
      <Mobile />
    </div>
  )
}

export default Electronics