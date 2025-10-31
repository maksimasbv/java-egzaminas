package lt.maksimas.library.controller.auth;

import jakarta.validation.Valid;
import lt.maksimas.library.controller.BaseController;
import lt.maksimas.library.dto.*;
import lt.maksimas.library.exception.ApiErrorException;
import lt.maksimas.library.model.Book;
import lt.maksimas.library.model.User;
import lt.maksimas.library.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api")
public class UserController extends BaseController {
    private final UserService userService;
    private final PasswordEncoder passwordEncoder;

    @Autowired
    public UserController(UserService userService, PasswordEncoder passwordEncoder) {
        this.userService = userService;
        this.passwordEncoder = passwordEncoder;
    }

    @PostMapping("/auth/register")
    public ResponseEntity<?> addUser(@Valid @RequestBody UserRequestDTO userRequestDTO) {
        if (userService.userExistsByEmail(userRequestDTO.email())) {
            return badRequest(null, "User already exists with such email");
        }

        User user = UserMapper.toEntity(userRequestDTO);
        user.setPassword((passwordEncoder.encode(user.getPassword())));

        UserResponseDTO responseDTO = UserMapper.toDTO(userService.saveUser(user));

        return created(responseDTO, "User created successfully.");
    }

    @GetMapping("/admin/users")
    @PreAuthorize("hasAuthority('SCOPE_ROLE_ADMIN')")
    public ResponseEntity<ApiResponse<UserListResponseDTO>> getAllBooks() {
        List<User> users = userService.findAllUsers();
        UserListResponseDTO userListResponseDTO = UserMapper.toListResponseDto(users);

        return ok(userListResponseDTO, users.isEmpty() ? "Users List is empty" : null);
    }

    @DeleteMapping("/admin/users/{userId}")
    @PreAuthorize("hasAuthority('SCOPE_ROLE_ADMIN')")
    public ResponseEntity<String> deleteUser(@PathVariable long userId) {

        userService.findUserById(userId).orElseThrow(() -> new ApiErrorException("User not found", HttpStatus.NOT_FOUND));

        userService.deleteUserById(userId);
        return ResponseEntity.ok("User deleted successfully");
    }


}
