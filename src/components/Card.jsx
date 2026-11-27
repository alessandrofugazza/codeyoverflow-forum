import Body from './Body'
import Header from './Header'

export default function Card({ profileImg, username, comment }) {
  return (
    <>
      <Header profileImg={profileImg} username={username} />
      <Body comment={comment} />
    </>
  )
}
