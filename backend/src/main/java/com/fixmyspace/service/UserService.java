package com.fixmyspace.service;

import com.fixmyspace.dto.Dtos.*;
import com.fixmyspace.entity.Complaint;
import com.fixmyspace.entity.User;
import com.fixmyspace.exception.AppException;
import com.fixmyspace.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService implements UserDetailsService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + email));
    }

    public User register(RegisterRequest req) {
        if (userRepository.findByEmail(req.getEmail()).isPresent())
            throw new AppException("Email already registered");
        User user = User.builder()
                .name(req.getName())
                .email(req.getEmail())
                .password(passwordEncoder.encode(req.getPassword()))
                .role(req.getRole() != null ? req.getRole() : User.Role.USER)
                .build();
        return userRepository.save(user);
    }

    public List<UserDto> getAllWorkers() {
        return userRepository.findByRole(User.Role.WORKER).stream()
                .map(w -> {
                    UserDto dto = toDto(w);
                    dto.setAssignedCount(userRepository.countAssigned(w.getId()));
                    dto.setCompletedCount(userRepository.countByWorkerAndStatus(w.getId(), Complaint.Status.COMPLETED));
                    return dto;
                }).toList();
    }

    public List<UserDto> getAllUsers() {
        return userRepository.findAll().stream().map(this::toDto).toList();
    }

    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }

    public UserDto toDto(User u) {
        UserDto dto = new UserDto();
        dto.setId(u.getId());
        dto.setName(u.getName());
        dto.setEmail(u.getEmail());
        dto.setRole(u.getRole().name());
        return dto;
    }
}
