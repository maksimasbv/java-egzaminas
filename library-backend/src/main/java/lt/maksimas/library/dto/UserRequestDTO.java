package lt.maksimas.library.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record UserRequestDTO(@NotBlank(message = "You must provide an email")
                             @Size(min = 8, max = 255, message = "Email must be between 8 and 255 characters")
                             @Email(message = "Invalid email format")
                             String email,

                             @NotBlank(message = "You must provide a name")
                             @Size(min = 2, max = 255, message = "Name must be between 2 and 255 characters")
                             @Pattern(regexp = "^[\\p{L} .'-]+$", message = "Name contains invalid characters")
                             String name,

                             @NotBlank(message = "You must provide a password")
                             @Size(min = 8, max = 255, message = "Password must be between 8 and 255 characters")
                             @Pattern(regexp = "^(?!.*\\s)(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^a-zA-Z\\d]).+$",
                                     message = "Invalid password format or missing character requirements")
                             String password) {
}
