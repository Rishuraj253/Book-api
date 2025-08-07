const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON body
app.use(express.json());

// In-memory book storage
let books = [];

// Home route
app.get('/', (req, res) => {
  res.send('📚 Welcome to the Book API');
});

// Get all books
app.get('/books', (req, res) => {
  res.json(books);
});

// Get a single book by ID
app.get('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const book = books.find(b => b.id === id);

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  res.json(book);
});

// Add a new book
app.post('/books', (req, res) => {
  const newBook = req.body;

  // Optional: auto-assign ID if not provided
  if (!newBook.id) {
    newBook.id = books.length ? books[books.length - 1].id + 1 : 1;
  }

  books.push(newBook);
  res.status(201).json({ message: 'Book added successfully', book: newBook });
});

// Update a book by ID
app.put('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const updatedBook = req.body;

  let bookIndex = books.findIndex(b => b.id === id);

  if (bookIndex === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }

  books[bookIndex] = { ...books[bookIndex], ...updatedBook };
  res.json({ message: 'Book updated successfully', book: books[bookIndex] });
});

// Delete a book by ID
app.delete('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const originalLength = books.length;
  books = books.filter(b => b.id !== id);

  if (books.length === originalLength) {
    return res.status(404).json({ message: 'Book not found' });
  }

  res.json({ message: 'Book deleted successfully' });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
