package lt.maksimas.library.controller;

import jakarta.validation.Valid;
import lt.maksimas.library.dto.*;
import lt.maksimas.library.exception.ApiErrorException;
import lt.maksimas.library.model.Book;
import lt.maksimas.library.model.Genre;
import lt.maksimas.library.service.GenreService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import static org.springframework.web.servlet.function.ServerResponse.*;

@RestController
@RequestMapping("/api")
public class GenreController extends BaseController {
    private final GenreService genreService;

    public GenreController(GenreService genreService) {
        this.genreService = genreService;
    }

    @PostMapping("/admin/genres")
    @PreAuthorize("hasAuthority('SCOPE_ROLE_ADMIN')")
    public ResponseEntity<?> addGenre(@RequestBody GenreRequestDTO genreRequestDTO) {
        if (genreService.genreExistsByName(genreRequestDTO.genreName())) {
            return badRequest(null, "Genre already exists");
        }

        Genre genre = GenreMapper.toEntity(genreRequestDTO);
        GenreResponseDTO responseDTO = GenreMapper.toDTO(genreService.addGenre(genre));
        return created(responseDTO, "Genre created successfully");
    }

    @GetMapping("/admin/genres")
    public ResponseEntity<ApiResponse<GenreListResponseDTO>> getAllGenres() {
        List<Genre> genres = genreService.findAllGenres();
        GenreListResponseDTO genreListResponseDTO = GenreMapper.toListResponseDto(genres);

        return ok(genreListResponseDTO, genres.isEmpty() ? "Genres List is empty" : null);
    }

    @GetMapping("/admin/genres/{genreId}")
    public ResponseEntity<ApiResponse<GenreResponseDTO>> getGenreById(@PathVariable long genreId) {
        Genre genre = genreService.findGenreById(genreId)
                .orElseThrow(() -> new ApiErrorException("Genre not found", HttpStatus.NOT_FOUND));

        GenreResponseDTO responseDTO = GenreMapper.toDTO(genre);
        return ok(responseDTO, null);
    }

    @DeleteMapping("/admin/genres/{genreId}")
    @PreAuthorize("hasAuthority('SCOPE_ROLE_ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteGenre(@PathVariable long genreId) {
        genreService.deleteGenre(genreId);

        return ok(null, "Genre deleted successfully");
    }

    @PutMapping("/admin/genres/{genreId}")
    @PreAuthorize("hasAuthority('SCOPE_ROLE_ADMIN')")
    public ResponseEntity<ApiResponse<GenreResponseDTO>> genreUpdate(@PathVariable long genreId, @Valid @RequestBody GenreRequestDTO genreRequestDTO) {
        Genre updatedGenre = genreService.updateGenre(genreId, genreRequestDTO);
        GenreResponseDTO genreResponseDTO = GenreMapper.toDTO(updatedGenre);

        return ok(genreResponseDTO, "Genre updated successfully");
    }
}

