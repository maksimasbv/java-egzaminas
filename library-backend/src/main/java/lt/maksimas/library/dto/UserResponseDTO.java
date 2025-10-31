package lt.maksimas.library.dto;

import lt.maksimas.library.model.Role;

import java.util.Set;

public record UserResponseDTO(long id,
                              String email,
                              String name,
                              Set<Role> roles
) {
}
