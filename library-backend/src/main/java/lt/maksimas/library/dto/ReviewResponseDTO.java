package lt.maksimas.library.dto;

public record ReviewResponseDTO(
        long reviewId,
        long userId,
        long bookId,
        String reviewText,
        Integer rating,
        String name
) {
}
