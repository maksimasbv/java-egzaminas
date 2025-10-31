package lt.maksimas.library.service;

import lt.maksimas.library.exception.ApiErrorException;
import lt.maksimas.library.model.reservation.Reservation;
import lt.maksimas.library.model.reservation.ReservationStatus;
import lt.maksimas.library.repository.ReservationRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReservationService {
    private final ReservationRepository reservationRepository;

    public ReservationService(ReservationRepository reservationRepository) {
        this.reservationRepository = reservationRepository;
    }

    public Reservation addReservation(Reservation reservation) {
        reservationRepository.save(reservation);
        return reservation;
    }

    public List<Reservation> getAll() {
        return reservationRepository.findAll();
    }

    public Reservation updateStatus(Long reservationId, ReservationStatus newStatus) {
        Reservation reservation = reservationRepository.findById(reservationId)
                .orElseThrow(() -> new ApiErrorException("Reservation not found", HttpStatus.NOT_FOUND));

        reservation.setStatus(newStatus);
        return reservationRepository.save(reservation);
    }

    public Reservation extendReservation(Long reservationId, int days) {
        Reservation reservation = reservationRepository.findById(reservationId)
                .orElseThrow(() -> new ApiErrorException("Reservation not found", HttpStatus.NOT_FOUND));

        if (reservation.getExtensionCount() >= 2) {
            throw new ApiErrorException("Reservation cannot be extended more than 2 times", HttpStatus.BAD_REQUEST);
        }

        reservation.setEndDate(reservation.getEndDate().plusDays(days));
        reservation.setExtensionCount(reservation.getExtensionCount() + 1);

        return reservationRepository.save(reservation);
    }

    public List<Reservation> findByUserId(long userId) {
        return reservationRepository.findByUser_UserId(userId);
    }
}
