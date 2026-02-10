//Detta är en consumer komponent som skall kunna komma åt providern

import { BookContext } from "../../contexts/BookProvider";
import './Search.css';

//Vi behöver useContext för att kunna komma åt providern
import {useContext, useRef} from 'react';

const Search = () => {

    const textVal = useRef<HTMLInputElement>(null);

    //Här anger vi att eventhandlern som finns i providern skall kunna användas här
    const {searchBooks} = useContext(BookContext);

    const handleClick = () => {
        if(textVal.current)
            searchBooks(textVal.current.value)

    }

    return(<div id="search">
            <input type="text" ref={textVal} />
            <button onClick={ handleClick}>Sök</button>

    </div>)

}

export default Search;