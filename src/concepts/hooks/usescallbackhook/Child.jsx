import React from 'react'

const Child = ({data}) => {
    console.log("child")
  return (
    <div>
      <h1>Child</h1>
    </div>
  )
}

export default React.memo(Child)
// its rerender
