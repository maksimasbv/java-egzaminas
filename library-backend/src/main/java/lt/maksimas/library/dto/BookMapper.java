package lt.maksimas.library.dto;

import lt.maksimas.library.model.Book;
import lt.maksimas.library.model.Genre;

import java.util.List;

//public static Excursion toEntity(ExcursionRequestDTO excursionRequestDTO) {
//    Excursion excursion = new Excursion();
//    excursion.setExcursionName(excursionRequestDTO.excursionName());
//    excursion.setDescription(excursionRequestDTO.description());
//    excursion.setPhotoUrl(excursionRequestDTO.photoUrl());
//    excursion.setDuration(excursionRequestDTO.duration());
//    excursion.setPrice(excursionRequestDTO.price());
//
//    return excursion;
//}
//
//public static ExcursionResponseDTO toDTO(Excursion excursion) {
//    ExcursionResponseDTO excursionResponseDTO = new ExcursionResponseDTO(excursion.getExcursionId(), excursion.getExcursionName(), excursion.getDescription(), excursion.getPhotoUrl(), excursion.getDuration(), excursion.getPrice(), RegistrationMapper.registrationResponseDTOList(excursion.getRegistrations()));
//
//    return excursionResponseDTO;
//}
//
// //    List<ExcursionResponseDTO> toResponseDtoList(List<Excursion> excursionList);
//
//public static ExcursionListResponseDTO toListResponseDto(List<Excursion> excursionList) {
//    return new ExcursionListResponseDTO(excursionList.stream().map(excursion -> toDTO(excursion)).toList());
//}

public class BookMapper {
    public static Book toEntity(BookRequestDTO bookRequestDTO) {
        Book book = new Book();
        book.setTitle(bookRequestDTO.title());
        book.setCoverUrl(bookRequestDTO.coverUrl());
        book.setAuthor(bookRequestDTO.author());
        book.setIsbn(bookRequestDTO.isbn());
        book.setPublishedYear(bookRequestDTO.publishedYear());
        //book.setGenre(genre.getGenreId());

        //Genre genre = new Genre();
        //genre.setGenreId(bookRequestDTO.genreId());
        //book.setGenre(genre);

        book.setDescription(bookRequestDTO.description());

        return book;
    }

    public static BookResponseDTO toDTO(Book book) {
        BookResponseDTO bookResponseDTO = new BookResponseDTO(book.getBookId(), book.getTitle(), book.getCoverUrl(), book.getAuthor(), book.getIsbn(), book.getPublishedYear(), book.getGenre() != null ? book.getGenre().getGenreId() : 0, book.getGenre() != null ? book.getGenre().getGenreName() : null, book.getDescription(), ReservationMapper.reservationResponseDTOList(book.getReservations()));
        //BookResponseDTO bookResponseDTO = new BookResponseDTO(book.getBookId(), book.getTitle(), book.getCoverUrl(), book.getAuthor(), book.getIsbn(), book.getPublishedYear(), book.getGenre().getGenreId(), book.getDescription());

        return bookResponseDTO;
    }

    public static BookListResponseDTO toListResponseDto(List<Book> bookList) {
        return new BookListResponseDTO(bookList.stream().map(book -> toDTO(book)).toList());
    }
}
