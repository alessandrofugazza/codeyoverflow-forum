import React from 'react'

export default function Header({ profileImg, username }) {
  return (
    <>
      <img src={profileImg} />
      <h1>{username}</h1>
    </>
  )
}
