package lt.maksimas.library.service;

import lt.maksimas.library.model.Review;
import lt.maksimas.library.repository.ReviewRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReviewService {
    private final ReviewRepository reviewRepository;

    public ReviewService(ReviewRepository reviewRepository) {
        this.reviewRepository = reviewRepository;
    }

    public Review addReview(Review review) {

        reviewRepository.save(review);
        return review;
    }

    public void deleteReview(long reviewId) {
        reviewRepository.deleteById(reviewId);
    }

    public List<Review> findReviewsByBookId(Long bookId) {
        return reviewRepository.findByBook_BookId(bookId);
    }
}
