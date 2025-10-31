package lt.maksimas.library.dto;

import lt.maksimas.library.model.Book;
import lt.maksimas.library.model.Genre;

import java.util.List;

public class BookMapper {
    public static Book toEntity(BookRequestDTO bookRequestDTO) {
        Book book = new Book();
        book.setTitle(bookRequestDTO.title());
        book.setCoverUrl(bookRequestDTO.coverUrl());
        book.setAuthor(bookRequestDTO.author());
        book.setIsbn(bookRequestDTO.isbn());
        book.setPages(bookRequestDTO.pages());

        book.setDescription(bookRequestDTO.description());

        return book;
    }

    public static BookResponseDTO toDTO(Book book) {
        BookResponseDTO bookResponseDTO = new BookResponseDTO(book.getBookId(), book.getTitle(), book.getCoverUrl(), book.getAuthor(), book.getIsbn(), book.getPages(), book.getGenre() != null ? book.getGenre().getGenreId() : 0, book.getGenre() != null ? book.getGenre().getGenreName() : null, book.getDescription(), ReservationMapper.reservationResponseDTOList(book.getReservations()));

        return bookResponseDTO;
    }

    public static BookListResponseDTO toListResponseDto(List<Book> bookList) {
        return new BookListResponseDTO(bookList.stream().map(book -> toDTO(book)).toList());
    }
}
