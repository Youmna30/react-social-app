import React from 'react'

const Error = ({errorMessage}) => {
  return (
    <div className='flex justify-center h-screen font-bold'>Something went wrong {errorMessage}</div>
  )
}

export default Error