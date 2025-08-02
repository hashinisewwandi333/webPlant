import React from 'react'

const Title = ({ text1, text2 }) => {
  return (
    <div className="inline-flex items-center gap-3 mb-4">
      <h2 className="text-lg sm:text-xl text-green-700 font-semibold">
        {text1}
        <span className="text-green-700 font-semibold"> {text2}</span>
      </h2>
      <div className="flex-1 h-[1.5px] sm:h-[2px] bg-green-700 rounded-md w-10 sm:w-16"></div>
    </div>
  )
}

export default Title

