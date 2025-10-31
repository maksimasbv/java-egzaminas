package lt.maksimas.library.controller;

import jakarta.validation.Valid;
import lt.maksimas.library.dto.*;
import lt.maksimas.library.exception.ApiErrorException;
import lt.maksimas.library.model.Book;
import lt.maksimas.library.service.BookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class BookController extends BaseController {
    private final BookService bookService;

    @Autowired
    public BookController(BookService bookService) {
        this.bookService = bookService;
    }

    @PostMapping("/admin/books")
//    //@PreAuthorize("hasAuthority('SCOPE_ROLE_CLIENT')")
//    public ResponseEntity<?> addBook(@Valid @RequestBody BookRequestDTO bookRequestDTO) {
//        if (bookService.bookExistsByTitle(bookRequestDTO.title())) {
//            return badRequest(null, "Book already exists with such title");
//        }
//
//        Book book = BookMapper.toEntity(bookRequestDTO);
//        BookResponseDTO responseDTO = BookMapper.toDTO(bookService.addBook(book));
//        return created(responseDTO, "Book created successfully.");
//    }
    public ResponseEntity<?> addBook(@Valid @RequestBody BookRequestDTO bookRequestDTO) {
        if (bookService.bookExistsByTitle(bookRequestDTO.title())) {
            return badRequest(null, "Book already exists with such title");
        }

        Book savedBook = bookService.addBook(bookRequestDTO);
        BookResponseDTO responseDTO = BookMapper.toDTO(savedBook);

        return created(responseDTO, "Book created successfully.");
    }

    @GetMapping("/books/{bookId}")
    public ResponseEntity<ApiResponse<BookResponseDTO>> getBookById(@PathVariable long bookId) {
        Book book = bookService.findBookById(bookId)
                .orElseThrow(() -> new ApiErrorException("Book not found", HttpStatus.NOT_FOUND));

        BookResponseDTO responseDTO = BookMapper.toDTO(book);
        return ok(responseDTO, null);
    }


    @GetMapping("/admin/books")
    public ResponseEntity<ApiResponse<BookListResponseDTO>> getAllBooks() {
        List<Book> books = bookService.findAllBooks();
        BookListResponseDTO bookListResponseDTO = BookMapper.toListResponseDto(books);

        return ok(bookListResponseDTO, books.isEmpty() ? "Books List is empty" : null);
    }


    @DeleteMapping("/admin/books/{bookId}")
    public ResponseEntity<ApiResponse<Void>> deleteBook(@PathVariable long bookId) {
        bookService.deleteBook(bookId);

        return ok(null, "Book deleted successfully");
    }

    @PutMapping("/admin/books/{bookId}")
    //@PreAuthorize("hasAnyAuthority('SCOPE_ROLE_CLIENT')")
    public ResponseEntity<ApiResponse<BookResponseDTO>> bookUpdate(@PathVariable long bookId, @Valid @RequestBody BookRequestDTO bookRequestDTO) {
        // excursionService.updateExcursion(excursionId, excursionRequestDTO);

        Book updatedBook = bookService.updateBook(bookId, bookRequestDTO);
        BookResponseDTO bookResponseDTO = BookMapper.toDTO(updatedBook);

        return ok(bookResponseDTO, "Book updated successfully");
    }

}
