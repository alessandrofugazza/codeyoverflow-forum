import { comments } from './commentData'
import './App.css'
import Card from './components/Card'

export default function App() {
  return (
    <>
      {comments.map((comment) => (
        <Card {...comment} />
      ))}
    </>
  )
}
