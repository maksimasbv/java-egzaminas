package lt.maksimas.library.dto;

import lt.maksimas.library.model.Genre;

import java.util.List;

public record BookResponseDTO(
        long bookId,
        String title,
        String coverUrl,
        String author,
        String isbn,
        long publishedYear,
        long genreId,
        String genreName,
        String description,
        List<ReservationResponseDTO> reservationResponseDTOList
) {

}
