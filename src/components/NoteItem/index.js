// Write your code here
import {Title, Note} from './styledComponents'

const NoteItem = props => {
  const {item} = props
  const {title, note} = item
  console.log(title)
  return (
    <>
      <Title>{title}</Title>
      <Note>{note}</Note>
    </>
  )
}

export default NoteItem
