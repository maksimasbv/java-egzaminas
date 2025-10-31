package lt.maksimas.library.dto;

import lt.maksimas.library.model.Book;
import lt.maksimas.library.model.Genre;

import java.util.List;

public class GenreMapper {
    public static Genre toEntity(GenreRequestDTO genreRequestDTO) {
        Genre genre = new Genre();
        genre.setGenreName(genreRequestDTO.genreName());

        return genre;
    }

    public static GenreResponseDTO toDTO(Genre genre) {
        GenreResponseDTO genreResponseDTO = new GenreResponseDTO(genre.getGenreId(), genre.getGenreName());

        return genreResponseDTO;
    }

    public static GenreListResponseDTO toListResponseDto(List<Genre> genreList) {
        return new GenreListResponseDTO(genreList.stream().map(genre -> toDTO(genre)).toList());
    }
}

