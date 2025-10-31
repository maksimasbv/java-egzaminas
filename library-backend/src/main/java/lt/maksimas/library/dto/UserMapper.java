package lt.maksimas.library.dto;

import lt.maksimas.library.model.Book;
import lt.maksimas.library.model.User;

import java.util.List;

public class UserMapper {

    public static User toEntity(UserRequestDTO userRequestDTO) {
        User user = new User();
        user.setEmail(userRequestDTO.email());
        user.setName(userRequestDTO.name());
        user.setPassword(userRequestDTO.password());

        return user;
    }

    public static UserResponseDTO toDTO(User user) {
        UserResponseDTO userResponseDTO = new UserResponseDTO(user.getUserId(), user.getEmail(), user.getName(), user.getRoles());

        return userResponseDTO;
    }

    public static UserListResponseDTO toListResponseDto(List<User> userList) {
        return new UserListResponseDTO(userList.stream().map(user -> toDTO(user)).toList());
    }
}
