package lt.maksimas.library.service;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lt.maksimas.library.dto.BookRequestDTO;
import lt.maksimas.library.dto.GenreRequestDTO;
import lt.maksimas.library.model.Book;
import lt.maksimas.library.model.Genre;
import lt.maksimas.library.repository.GenreRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class GenreService {
    private final GenreRepository genreRepository;

    public GenreService(GenreRepository genreRepository) {
        this.genreRepository = genreRepository;
    }

    public List<Genre> findAllGenres() {
        return genreRepository.findAll();
    }

    public boolean genreExistsByName(String genreName) {
        //return genreRepository.findByGenreName(genreName);
        return genreRepository.findByGenreName(genreName).isPresent();
    }

    public Genre addGenre(Genre genre) {
        genreRepository.save(genre);
        return genre;
    }

    public void deleteGenre(long genreId) {
        genreRepository.deleteById(genreId);
    }

    public Genre updateGenre(long genreId, @Valid GenreRequestDTO dto) {
        Genre genre = genreRepository.findById(genreId).orElseThrow(()-> new IllegalArgumentException("Genre not found"));
        genre.setGenreName(dto.genreName());

        return genreRepository.save(genre);
    }

    public Optional<Genre> findGenreById(long genreId) {
        return genreRepository.findById(genreId);
    }
}

