import React,{children, createContext,useReducer} from 'react'
import { bookReducer } from './BookReducer'

const initialstate={
  books:[]
}

export const BookContext=createContext(initialstate)

export const BookProvider=({children})=>{
  const [state,dispatch]=useReducer(bookReducer,initialstate);

  return(
    <BookContext.Provider value={{books:state.books,dispatch}}>
      {children}
    </BookContext.Provider>


  )
}


