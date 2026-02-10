import './BookCard.css'
import type { Book } from '../../types/Types'


interface BookCardProps{
    book:Book
}

//Denna komponent får ett bok objekt och visar som ett card
const BookCard = ({book}:BookCardProps) => {

    const handleClick = () =>{
        alert("Här kan man routa till en detaljsida med useNavigate");
    }

    return(<div className="bookStyle">
        <h4>{book.title}</h4>
        <p>{book.description}</p>
        <button onClick={handleClick}>Visa detaljer</button>

    </div>)

}

export default BookCard;