package lt.maksimas.library.controller;

import jakarta.validation.Valid;
import lt.maksimas.library.dto.ApiResponse;
import lt.maksimas.library.dto.ReservationMapper;
import lt.maksimas.library.dto.ReservationRequestDTO;
import lt.maksimas.library.dto.ReservationResponseDTO;
import lt.maksimas.library.exception.ApiErrorException;
import lt.maksimas.library.model.Book;
import lt.maksimas.library.model.User;
import lt.maksimas.library.model.reservation.Reservation;
import lt.maksimas.library.model.reservation.ReservationStatus;
import lt.maksimas.library.service.BookService;
import lt.maksimas.library.service.ReservationService;
import lt.maksimas.library.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ReservationController extends BaseController {
    private final ReservationService reservationService;
    private final UserService userService;
    private final BookService bookService;


    @Autowired
    public ReservationController(ReservationService reservationService, UserService userService, BookService bookService) {
        this.reservationService = reservationService;
        this.userService = userService;
        this.bookService = bookService;
    }

    @PostMapping("/user/reservations")
    public ResponseEntity<?> reserveBook(@Valid @RequestBody ReservationRequestDTO reservationRequestDTO) {
        long bookId = reservationRequestDTO.bookId();
        User user = userService.findUserById(reservationRequestDTO.userId()).orElseThrow(() -> new UsernameNotFoundException("User not found."));
        if (user.getReservations().stream().anyMatch(reservation -> reservation.getBook().getBookId() == bookId)) {
            return badRequest(null, "Reservation already exists");
        }

        Book book = bookService.findBookById(bookId).orElseThrow(() -> new ApiErrorException("Book not found", HttpStatus.NOT_FOUND));
        Reservation reservation = ReservationMapper.toEntity(book, user, reservationRequestDTO);
        ReservationResponseDTO responseDTO = ReservationMapper.toDTO(reservationService.addReservation(reservation));
        return created(responseDTO, "User reserved a book successfully.");
    }

    @GetMapping("/user/reservations")
    public ResponseEntity<?> getAllReservations() {
        List<Reservation> reservationList = reservationService.getAll();
        ReservationMapper.reservationResponseDTOList(reservationList);
        return ok(reservationList);
    }

    @PutMapping("/admin/reservations/{id}/status")
    @PreAuthorize("hasAuthority('SCOPE_ROLE_ADMIN')")
    public ResponseEntity<ApiResponse<ReservationResponseDTO>> updateReservationStatus(
            @PathVariable Long id,
            @RequestParam ReservationStatus status) {
        Reservation updated = reservationService.updateStatus(id, status);
        return ok(ReservationMapper.toDTO(updated), "Reservation status updated successfully");
    }

    @GetMapping("/admin/reservations")
    @PreAuthorize("hasAuthority('SCOPE_ROLE_ADMIN')")
    public ResponseEntity<?> getAllReservationsForAdmin() {
        List<Reservation> reservations = reservationService.getAll();
        List<ReservationResponseDTO> response = ReservationMapper.reservationResponseDTOList(reservations);
        return ok(response);
    }

    @PutMapping("/user/reservations/{id}/extend")
    public ResponseEntity<ApiResponse<ReservationResponseDTO>> extendReservation(
            @PathVariable Long id,
            @RequestParam int days) {
        Reservation updated = reservationService.extendReservation(id, days);
        return ok(ReservationMapper.toDTO(updated), "Reservation extended");
    }

    @GetMapping("/user/reservations/{userId}")
    public ResponseEntity<ApiResponse<List<ReservationResponseDTO>>> getUserReservations(@PathVariable long userId) {
        List<Reservation> reservations = reservationService.findByUserId(userId);
        List<ReservationResponseDTO> dtoList = reservations.stream()
                .map(ReservationMapper::toDTO)
                .toList();
        return ok(dtoList, null);
    }
}
