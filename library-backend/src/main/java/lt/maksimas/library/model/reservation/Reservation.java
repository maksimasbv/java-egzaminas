package lt.maksimas.library.model.reservation;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lt.maksimas.library.model.Book;
import lt.maksimas.library.model.User;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "reservations")
public class Reservation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long reservationId;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne
    @JoinColumn(name = "book_id", nullable = false)
    private Book book;

    @Enumerated
    private ReservationStatus status = ReservationStatus.LAUKIAMA;

    private LocalDate startDate;
    private LocalDate endDate;

    private int extensionCount = 0; // kiek kartų pratęsta

    public Reservation(User user, Book book) {
        this.user = user;
        this.book = book;
    }

}
