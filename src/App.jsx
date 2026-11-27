import { comments } from './data/commentData'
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
