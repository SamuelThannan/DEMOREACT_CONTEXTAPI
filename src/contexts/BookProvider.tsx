//Providern är den globala datakällan som hela komponentträdet skall kunna komma åt

import GetBooks from "../services/BookService";
import type {Book, BookContextType} from '../types/Types'
import{useState, createContext} from 'react';


export const BookContext = createContext<BookContextType|null>(null);

const BookProvider: React.FC<{children:React.ReactNode}> = (props) => {

    //Detta är en state variabel som håller alla böcker som vi får från sökningen
    const[books, setBooks] = useState<Book[]>([]);

    const searchBooks = (condition:string) => {

        //Anropa servicen och gör en sökning. Lägg in resultatet i state
        GetBooks(condition)
        .then(result => setBooks(result));

    }

    //Här exponerar vi bookslistan och sökfunktionen till alla komponenter
    return(<BookContext.Provider value={{books, searchBooks}}>
        {props.children}
    </BookContext.Provider>)

}

export default BookProvider;