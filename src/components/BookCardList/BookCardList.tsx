//Detta används för att koppla upp sig mot providern
import { BookContext } from "../../contexts/BookProvider";
import { useContext } from "react";
import type { BookContextType } from "../../types/Types";
import BookCard from "../BookCard/BookCard";

//Tar ej emot props utan hämtar dessa direkt istället från providern
const BookCardList = () => {

    //Här hämtar vi resultatet av sökningen från providern
    const{books} = useContext(BookContext) as BookContextType;

    const list = books.map(book => {
        return(<BookCard key={book.id} book={book}/>)

    })
    return(<>{list}</>)

}

export default BookCardList;