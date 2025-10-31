package lt.maksimas.library.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lt.maksimas.library.model.reservation.Reservation;

import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "books")
public class Book {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long bookId;

    private String title;
    private String coverUrl;
    private String author;
    private String isbn;
    private long publishedYear;

    @ManyToOne
    @JoinColumn(name = "genre_id", referencedColumnName = "genreId")
    private Genre genre;
    private String description;

    public Book(long bookId, String coverUrl, String title, String author, String isbn, long publishedYear, Genre genre, String description) {
        this.bookId = bookId;
        this.title = title;
        this.coverUrl = coverUrl;
        this.author = author;
        this.isbn = isbn;
        this.publishedYear = publishedYear;
        this.genre = genre;
        this.description = description;
    }

    @OneToMany(mappedBy = "book", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Reservation> reservations = new ArrayList<>();


    @OneToMany(mappedBy = "book", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Review> reviews = new ArrayList<>();

}