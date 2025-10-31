package lt.maksimas.library.dto;

import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

public record ReservationRequestDTO(
        @NotNull(message = "User id is required")
        long userId,
        @NotNull(message = "Book id is required")
        long bookId,
        @NotNull
        LocalDate startDate,
        @NotNull
        LocalDate endDate
) {
}
