// Style your elements here
import styled from 'styled-components'

export const MainContainer = styled.div`
  height: 100vh;
  padding: 5px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`
export const Heading = styled.h1`
  font-size: 25px;
  font-family: Bree Serif;
  color: #4c63b6;
`
export const Form = styled.form`
  height: 34%;
  width: 60%;
  border-radius: 4px;
  box-shadow: 0 0 3px 3px #d8d8d8;
  display: flex;
  flex-direction: column;
  padding: 1%;
`
export const InputText = styled.input`
  height: 20%;
  width: 70%;
  margin-bottom: 2%;
  color: #1e293b;
  font-family: Roboto; 
  border: none;
`
export const InputTextArea = styled.textarea`
  height: 40%;
  width: 90%;
  margin-bottom: 2%;
  color: #1e293b;
  font-family: Bree Serif;
  border: none;
`
export const Button = styled.button`
  height: 15%;
  width: 7%;
  background-color: #4c63b6;
  border: none;
  border-radius: 4px;
  color: #ffffff;
  font-size: 13px;
  font-family: Roboto;
  align-self: flex-end;
`
export const NoNotesContainer = styled.div`
  height: 30%;
  width: 60%;
  padding: 3%;
  margin-top: 5%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`
export const NotesEmptyImage = styled.img`
  height: 50%;
  width: 25%;
`
export const NoNotesHeading = styled.h1`
  font-size: 12px;
  font-family: Roboto;
  color: #1e293b;
`
export const NoNotesText = styled.p`
  font-size: 10px;
  font-family: Roboto;
  color: #334155;
`
export const NoteItemsList = styled.ul`
  padding: 2px;
  margin-top: 2%;
  height: 80%;
  width: 70%;
  display: flex;
  flex-wrap: wrap;
  list-style-type: none;
`
export const ListItem = styled.li`
  height: 30%;
  width: 25%;
  margin-right: 2px;
  border-radius: 4px;
  border: 2px solid #aab8c8;
  flex-wrap: wrap;
`
