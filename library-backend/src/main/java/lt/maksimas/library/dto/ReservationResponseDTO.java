package lt.maksimas.library.dto;

import lt.maksimas.library.model.reservation.ReservationStatus;

import java.time.LocalDate;

public record ReservationResponseDTO(
        long reservationId, long userId, long bookId, String title, String author, ReservationStatus status,
        LocalDate startDate,
        LocalDate endDate,
        int extensionCount
) {
}
