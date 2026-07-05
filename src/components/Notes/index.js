// Write your code here
import {useState} from 'react'
import {v4 as uuidv4} from 'uuid'
import NoteItem from '../NoteItem'

import {
  MainContainer,
  Heading,
  Form,
  InputText,
  InputTextArea,
  Button,
  NoNotesContainer,
  NotesEmptyImage,
  NoNotesHeading,
  NoNotesText,
  NoteItemsList,
  ListItem,
} from './styledComponents'

const Notes = () => {
  const [title, setTitle] = useState('')
  const [note, setNote] = useState('')
  const [notesList, setItems] = useState([])

  const onChangeTitle = event => setTitle(event.target.value)
  const onChangeNote = event => setNote(event.target.value)

  const onSubmitForm = event => {
    event.preventDefault()
    const newItem = {
      id: uuidv4(),
      title,
      note,
    }
    setItems(prevState => [...prevState, newItem])
    setTitle('')
    setNote('')
  }

  const listLength = notesList.length

  const noNotes = () => (
    <NoNotesContainer>
      <NotesEmptyImage
        src="https://assets.ccbp.in/frontend/hooks/empty-notes-img.png"
        alt="notes empty"
      />
      <NoNotesHeading>No Notes Yet</NoNotesHeading>
      <NoNotesText>Notes you add will appear here</NoNotesText>
    </NoNotesContainer>
  )

  return (
    <MainContainer>
      <Heading>Notes</Heading>
      <Form onSubmit={onSubmitForm}>
        <InputText
          type="text"
          placeholder="Title"
          onChange={onChangeTitle}
          value={title}
        />
        <InputTextArea
          placeholder="Take a Note..."
          onChange={onChangeNote}
          value={note}
        />
        <Button type="submit">Add</Button>
      </Form>
      {listLength > 0 ? (
        <NoteItemsList>
          {notesList.map(eachItem => (
            <ListItem key={eachItem.id}>
              <NoteItem key={eachItem.id} item={eachItem} />
            </ListItem>
          ))}
        </NoteItemsList>
      ) : (
        noNotes()
      )}
    </MainContainer>
  )
}
export default Notes
