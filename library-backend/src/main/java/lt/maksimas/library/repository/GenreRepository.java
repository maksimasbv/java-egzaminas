package lt.maksimas.library.repository;

import lt.maksimas.library.model.Genre;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface GenreRepository extends JpaRepository<Genre, Long> {
    //boolean findByGenreName(String genreName);
    Optional<Genre> findByGenreName(String genreName);
}
