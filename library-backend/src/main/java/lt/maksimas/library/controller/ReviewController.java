package lt.maksimas.library.controller;

import jakarta.validation.Valid;
import lt.maksimas.library.dto.ApiResponse;
import lt.maksimas.library.dto.ReviewMapper;
import lt.maksimas.library.dto.ReviewRequestDTO;
import lt.maksimas.library.dto.ReviewResponseDTO;
import lt.maksimas.library.exception.ApiErrorException;
import lt.maksimas.library.model.Book;
import lt.maksimas.library.model.Review;
import lt.maksimas.library.model.User;
import lt.maksimas.library.service.BookService;
import lt.maksimas.library.service.ReviewService;
import lt.maksimas.library.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ReviewController extends BaseController {
    private final ReviewService reviewService;
    private final UserService userService;
    private final BookService bookService;

    public ReviewController(ReviewService reviewService, UserService userService, BookService bookService) {
        this.reviewService = reviewService;
        this.userService = userService;
        this.bookService = bookService;
    }

    @PostMapping("/user/reviews")
    //@PreAuthorize("hasAuthority('SCOPE_ROLE_CLIENT')")
    public ResponseEntity<?> addReview(@Valid @RequestBody ReviewRequestDTO reviewRequestDTO) {
        long bookId = reviewRequestDTO.bookId();
        User user = userService.findUserById(reviewRequestDTO.userId()).orElseThrow(() -> new UsernameNotFoundException("User not found."));
        if (user.getReviews().stream().anyMatch(review -> review.getBook().getBookId() == bookId)) {
            return badRequest(null, "Review already exists");
        }

        Book book = bookService.findBookById(bookId).orElseThrow(() -> new ApiErrorException("Book not found", HttpStatus.NOT_FOUND));
        Review review = ReviewMapper.toEntity(book, user, reviewRequestDTO);
        ReviewResponseDTO responseDTO = ReviewMapper.toDTO(reviewService.addReview(review));
        return created(responseDTO, "Review created successfully.");
    }

    @GetMapping("/books/{bookId}/reviews")
    public ResponseEntity<ApiResponse<List<ReviewResponseDTO>>> getBookReviews(@PathVariable long bookId) {
        List<Review> reviews = reviewService.findReviewsByBookId(bookId);
        List<ReviewResponseDTO> responseDTOs = reviews.stream()
                .map(ReviewMapper::toDTO)
                .toList();

        return ok(responseDTOs, reviews.isEmpty() ? "No reviews yet" : null);
    }

    @DeleteMapping("/user/reviews/{reviewId}")
    public ResponseEntity<ApiResponse<Void>> deleteReview(@PathVariable long reviewId) {
        reviewService.deleteReview(reviewId);

        return ok(null, "Review deleted successfully");
    }
}
