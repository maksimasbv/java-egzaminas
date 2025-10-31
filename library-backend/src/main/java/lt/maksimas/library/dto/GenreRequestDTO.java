package lt.maksimas.library.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record GenreRequestDTO(
        @NotNull(message = "Genre name is required")
        @Size(max = 500, message = "Genre name must be up to 500 characters")
        String genreName
) {
}
