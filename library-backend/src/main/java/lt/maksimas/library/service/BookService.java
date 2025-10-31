package lt.maksimas.library.service;

import lt.maksimas.library.dto.BookMapper;
import lt.maksimas.library.dto.BookRequestDTO;
import lt.maksimas.library.model.Book;
import lt.maksimas.library.model.Genre;
import lt.maksimas.library.repository.BookRepository;
import lt.maksimas.library.repository.GenreRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BookService {
    private final BookRepository bookRepository;
    private final GenreRepository genreRepository;

    public BookService(BookRepository bookRepository, GenreRepository genreRepository) {
        this.bookRepository = bookRepository;
        this.genreRepository = genreRepository;
    }


    public boolean bookExistsByTitle(String title) {
        return bookRepository.existsByTitle(title);
    }

    public Book addBook(BookRequestDTO dto) {
        Book book = BookMapper.toEntity(dto);
        Genre genre = genreRepository.findById(dto.genreId())
                .orElseThrow(() -> new RuntimeException("Genre not found"));
        book.setGenre(genre);
        bookRepository.save(book);
        return book;
    }

    public List<Book> findAllBooks() {
        return bookRepository.findAll();
    }

    public void deleteBook(long bookId) {
        bookRepository.deleteById(bookId);
    }

    public Book updateBook(long bookId, BookRequestDTO dto) {
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new IllegalArgumentException("Book not found"));

        book.setTitle(dto.title());
        book.setCoverUrl(dto.coverUrl());
        book.setAuthor(dto.author());
        book.setIsbn(dto.isbn());
        book.setPublishedYear(dto.publishedYear());
        book.setDescription(dto.description());

        Genre genre = genreRepository.findById(dto.genreId())
                .orElseThrow(() -> new IllegalArgumentException("Genre not found"));
        book.setGenre(genre);

        return bookRepository.save(book);
    }

    private Book getBookById(long bookId) {
        return bookRepository.findById(bookId).orElseThrow(() -> new IllegalArgumentException("Book not found"));
    }

    public Optional<Book> findBookById(long bookId) {
        return bookRepository.findById(bookId);
    }
}
