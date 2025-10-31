package lt.maksimas.library.dto;

import lt.maksimas.library.model.Book;
import lt.maksimas.library.model.Review;
import lt.maksimas.library.model.User;

public class ReviewMapper {
    public static Review toEntity(Book book, User user, ReviewRequestDTO reviewRequestDTO) {
        Review review = new Review();
        review.setUser(user);
        review.setBook(book);
        review.setReviewText(reviewRequestDTO.reviewText());
        review.setRating(reviewRequestDTO.rating());

        return review;
    }

    public static ReviewResponseDTO toDTO(Review review) {
        ReviewResponseDTO reviewResponseDTO = new ReviewResponseDTO(review.getReviewId(), review.getUser().getUserId(), review.getBook().getBookId(), review.getReviewText(), review.getRating(), review.getUser().getName());

        return reviewResponseDTO;
    }
}
