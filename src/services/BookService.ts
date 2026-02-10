import type { Book } from "../types/Types";

const GetBooks = async (condition:string) => {

    //Vi hämtar 40 böcker från web api:et
    const url="https://fakerapi.it/api/v2/books?_quantity=40";

    const result = await fetch(url).then(response => response.json());

    //Vi gör ett urval på sökvillkoret bland dessa 40 böcker och tar fram en lista med träffar
    const books:Book[] = result.data.filter((book:Book) => book.title.includes(condition));

    return books;
}

export default GetBooks;