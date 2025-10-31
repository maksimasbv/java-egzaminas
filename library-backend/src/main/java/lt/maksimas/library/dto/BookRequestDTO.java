package lt.maksimas.library.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import lt.maksimas.library.model.Genre;
import org.hibernate.validator.constraints.URL;

import java.math.BigDecimal;

public record BookRequestDTO(
        @NotNull(message = "Book name is required")
        @Size(max = 500, message = "Book name must be up to 500 characters")
        String title,

        @NotNull(message = "Cover url is required")
        //@URL
        String coverUrl,

        @NotNull(message = "Author name is required")
        @Size(max = 500, message = "Author name must be up to 500 characters")
        String author,

        @NotNull(message = "ISBN code is required")
        @Size(max = 500, message = "ISBN must be up to 500 characters")
        String isbn,

        @NotNull(message = "Published year is required")
        @Positive(message = "Year must be positive number")
        long publishedYear,

        //@NotNull(message = "Genre is required")
        //@Size(max = 500, message = "Genre name must be up to 500 characters")
        long genreId,

        @NotNull(message = "Description is required")
        @Size(max = 2000, min = 50, message = "Description must be under 2000 characters")
        String description


) {

}
