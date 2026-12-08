const defaultBooks = [
    { title: "The Silent Patient", author: "Alex Michaelides", genre: "Popular Fiction & thrillers", quantity: 23 },
    { title: "Atomic Habits", author: "James Clear", genre: "Self-help", quantity: 15 },
    { title: "The Midnight Library", author: "Matt Haig", genre: "Fiction", quantity: 10 },
    { title: "Rich Dad Poor Dad", author: "Robert T. Kiyosaki", genre: "Personal Finance", quantity: 5 },
    { title: "The 7 Habits of Highly Effective People", author: "Stephen R. Covey", genre: "Self-help", quantity: 43 },
    { title: "Good Omens", author: "Neil Gaiman", genre: "Comedy", quantity: 20 }
];

let books = [];
let borrowedBooks = [];
let returnedBooks = [];

function press() {
    const user = document.getElementById("user")?.value;
    const pass = document.getElementById("pass")?.value;
    if (user === "admin" && pass === "admin@123") {
        window.location.href = "Addbook.html";
    } else {
        alert("Username and password is Incorrect");
    }
}

function addBook() {
    const title = document.getElementById('title')?.value.trim();
    const author = document.getElementById('author')?.value.trim();
    const genre = document.getElementById('genre')?.value.trim();
    const quantity = parseInt(document.getElementById('quantity')?.value);

    if (title && author && genre && quantity > 0) {
        const existingBook = books.find(b => b.title.toLowerCase() === title.toLowerCase());
        if (existingBook) {
            existingBook.quantity += quantity;
        } else {
            books.push({ title, author, genre, quantity });
        }
        localStorage.setItem('books', JSON.stringify(books));
        displayBooks();
        alert('Book added successfully!');
        document.getElementById('title').value = '';
        document.getElementById('author').value = '';
        document.getElementById('genre').value = '';
        document.getElementById('quantity').value = '';
    } else {
        alert('Please fill in all fields with a valid quantity.');
    }
}

function displayBooks() {
    const table = document.getElementById('bookTable');
    if (!table) return;

    table.innerHTML = '';
    books.forEach(book => {
        const row = `<tr>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.genre}</td>
            <td>${book.quantity}</td>
        </tr>`;
        table.innerHTML += row;
    });
}

function searchBooks() {
    const query = document.getElementById('search')?.value.toLowerCase() || '';
    const filtered = books.filter(book => book.title.toLowerCase().includes(query));
    const table = document.getElementById('bookTable');
    if (!table) return;

    table.innerHTML = '';
    filtered.forEach(book => {
        const row = `<tr>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.genre}</td>
            <td>${book.quantity}</td>
        </tr>`;
        table.innerHTML += row;
    });
}

function borrowBook() {
    const name = document.getElementById('yourname')?.value.trim();
    const phone = document.getElementById('phno')?.value.trim();
    const title = document.getElementById('borrowTitle')?.value.trim();

    if (!name || !phone || !title) {
        alert('Please fill in all fields.');
        return;
    }

    const book = books.find(b => b.title.toLowerCase() === title.toLowerCase());

    if (book && book.quantity > 0) {
        book.quantity--;
        borrowedBooks.push({
            name: name,
            title: book.title,
            date: new Date().toLocaleString(),
            phone: phone
        });
        localStorage.setItem('books', JSON.stringify(books));
        localStorage.setItem('borrowedBooks', JSON.stringify(borrowedBooks));
        displayBooks();
        displayBorrowed();
        alert('Book borrowed successfully!');
        document.getElementById('yourname').value = '';
        document.getElementById('phno').value = '';
        document.getElementById('borrowTitle').value = '';
    } else {
        alert('Book not available or not found.');
    }
}

function returnBook() {
    const name = document.getElementById('yourname')?.value.trim();
    const phone = document.getElementById('phno')?.value.trim();
    const title = document.getElementById('returnTitle')?.value.trim();

    if (!name || !phone || !title) {
        alert('Please fill in all fields.');
        return;
    }

    const book = books.find(b => b.title.toLowerCase() === title.toLowerCase());

    if (book) {
        book.quantity++;
    } else {
        books.push({ title, author: "Unknown", genre: "Unknown", quantity: 1 });
    }

    returnedBooks.push({
        name: name,
        title: book ? book.title : title,
        date: new Date().toLocaleString(),
        phone: phone
    });
    localStorage.setItem('books', JSON.stringify(books));
    localStorage.setItem('returnedBooks', JSON.stringify(returnedBooks));
    displayBooks();
    displayReturned();
    alert('Book returned successfully!');
    document.getElementById('yourname').value = '';
    document.getElementById('phno').value = '';
    document.getElementById('returnTitle').value = '';
}

function displayBorrowed() {
    const table = document.getElementById('borrowedTable');
    if (!table) return;

    table.innerHTML = '';
    borrowedBooks.forEach(entry => {
        const row = `<tr>
            <td>${entry.name}</td>
            <td>${entry.title}</td>
            <td>${entry.date}</td>
            <td>${entry.phone}</td>
        </tr>`;
        table.innerHTML += row;
    });
}

function displayReturned() {
    const table = document.getElementById('returnedTable');
    if (!table) return;

    table.innerHTML = '';
    returnedBooks.forEach(entry => {
        const row = `<tr>
            <td>${entry.name}</td>
            <td>${entry.title}</td>
            <td>${entry.date}</td>
            <td>${entry.phone}</td>
        </tr>`;
        table.innerHTML += row;
    });
}

window.onload = function () {
    const storedBooks = localStorage.getItem('books');
    const storedBorrowed = localStorage.getItem('borrowedBooks');
    const storedReturned = localStorage.getItem('returnedBooks');

    if (storedBooks) {
        books = JSON.parse(storedBooks);
    } else {
        books = defaultBooks;
        localStorage.setItem('books', JSON.stringify(books));
    }

    if (storedBorrowed) borrowedBooks = JSON.parse(storedBorrowed);
    if (storedReturned) returnedBooks = JSON.parse(storedReturned);

    displayBooks();
    displayBorrowed();
    displayReturned();
};
// Render books in the table
function displayBooks(bookList = null) {
    const books = bookList || JSON.parse(localStorage.getItem("books")) || [];
    const tableBody = document.getElementById("bookTable");
    tableBody.innerHTML = "";

    books.forEach((book, index) => {
        const row = `
            <tr>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>${book.genre}</td>
                <td>${book.quantity}</td>
                <td>
                    <button onclick="editBook(${index})" class="edit-btn">Edit</button>
                    <button onclick="deleteBook(${index})" class="delete-btn">Delete</button>
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

// Delete a book
function deleteBook(index) {
    let books = JSON.parse(localStorage.getItem("books")) || [];
    
    if (confirm(`Are you sure you want to delete "${books[index].title}"?`)) {
        books.splice(index, 1);
        localStorage.setItem("books", JSON.stringify(books));
        displayBooks();
    }
}

// Edit a book
function editBook(index) {
    let books = JSON.parse(localStorage.getItem("books")) || [];
    let book = books[index];

    const newTitle = prompt("Edit Title:", book.title);
    const newAuthor = prompt("Edit Author:", book.author);
    const newGenre = prompt("Edit Genre:", book.genre);
    const newQuantity = prompt("Edit Quantity:", book.quantity);

    // Update only if user didn't click Cancel on all prompts
    if (newTitle !== null && newAuthor !== null && newGenre !== null && newQuantity !== null) {
        books[index] = {
            title: newTitle.trim() || book.title,
            author: newAuthor.trim() || book.author,
            genre: newGenre.trim() || book.genre,
            quantity: parseInt(newQuantity) >= 0 ? parseInt(newQuantity) : book.quantity
        };
        localStorage.setItem("books", JSON.stringify(books));
        displayBooks();
    }
}

// Ensure search works alongside the new buttons
function searchBooks() {
    const query = document.getElementById("search").value.toLowerCase();
    const books = JSON.parse(localStorage.getItem("books")) || [];
    const filtered = books.filter(book => book.title.toLowerCase().includes(query));
    displayBooks(filtered);
}

// Load books when the page opens
window.onload = () => displayBooks();