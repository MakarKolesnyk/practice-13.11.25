function  filterBookByGenre (books, genre){
    return books.filter((book)=>book.genre === genre)
}
const bookGenre = filterBookByGenre(books, "Дистопія");
// console.table(bookGenre);

function filterBooksByPages (book, minPages, maxPages){
    return books.filter((book)=>book.pages >= minPages && book.pages<=maxPages);
}
const bookPages = filterBooksByPages(books, 200,500);
// console.table(bookPages);

function sortBookByPages (books){
    return books.toSorted((book1,book2)=>book1.pages - book2.pages)
}
const bookPagesSort = sortBookByPages(books)
// console.table(bookPagesSort);

function sortBookByYearCreate (book){
    return books.toSorted((book1,book2)=>book2.yearCreate - book1.yearCreate)
}
const bookYearCreateSort = sortBookByYearCreate(books);
// console.table(bookYearCreateSort);

function getTitleByAuthor (books, author){
    return books.filter((book)=>book.author === author).map((book)=> book.title);
}
const titleByAuthor = getTitleByAuthor(books, "Федір Достоєвський");
// console.table(titleByAuthor);

function getAuthorByYearCreate (books, yearCreate) {
    return books.filter((book)=>book.yearCreate === yearCreate).map((book)=>book.author);
}
const authorByYearCreate = getAuthorByYearCreate(books, 1866);
// console.table(authorByYearCreate);

function sortBooksByTitleInGenre(books, genre){
    return books.filter((book)=>book.genre===genre).toSorted((book1,book2)=>{
        if(book1.title === book2.title){
            return 0;
        } 
        if(book1.title > book2.title) {
            return 1;
        }
        if(book1.title < book2.title) {
            return -1;
        }
    })
}
const sortBooksInGenre = sortBooksByTitleInGenre(books, "Дистопія")
console.table(sortBooksInGenre)