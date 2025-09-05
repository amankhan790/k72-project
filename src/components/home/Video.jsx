import React from 'react'

const Video = () => {
  return (
    <div className='w-full h-full'>
      <video className='w-full h-full object-cover'
      autoPlay loop muted
      src='/k72-project/public/video/main-image.mp4'></video>
    </div>
  )
}

export default Video;
