package lt.maksimas.library.dto;

import lt.maksimas.library.model.Book;
import lt.maksimas.library.model.User;
import lt.maksimas.library.model.reservation.Reservation;

import java.util.List;

import static java.util.stream.Collectors.toList;

public class ReservationMapper {

    public static Reservation toEntity(Book book, User user, ReservationRequestDTO reservationRequestDTO) {
        Reservation reservation = new Reservation();
        reservation.setUser(user);
        reservation.setBook(book);
        reservation.setStartDate(reservationRequestDTO.startDate());
        reservation.setEndDate(reservationRequestDTO.endDate());
        reservation.setExtensionCount(0);

        return reservation;
    }

    public static ReservationResponseDTO toDTO(Reservation reservation) {

        return new ReservationResponseDTO(reservation.getReservationId(), reservation.getUser().getUserId(), reservation.getBook().getBookId(), reservation.getBook().getTitle(), reservation.getBook().getAuthor(), reservation.getStatus(), reservation.getStartDate(), reservation.getEndDate(), reservation.getExtensionCount());
    }

    public static List<ReservationResponseDTO> reservationResponseDTOList(List<Reservation> reservations) {
        return reservations.stream().map(reservation -> toDTO(reservation)).toList();
    }
}
