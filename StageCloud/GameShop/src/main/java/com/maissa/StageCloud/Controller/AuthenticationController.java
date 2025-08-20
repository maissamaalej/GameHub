package com.maissa.StageCloud.Controller;

import com.maissa.StageCloud.Model.User;
import com.maissa.StageCloud.Service.AuthenticationService;
import com.maissa.StageCloud.dto.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Base64;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "https://proud-meadow-057d3e60f.2.azurestaticapps.net", allowCredentials = "true")
public class AuthenticationController {

    private final AuthenticationService authenticationService;

    @PostMapping("/signup")
    public ResponseEntity<User> SignUp(@RequestBody SignUpRequest signUpRequest) {
        return ResponseEntity.ok(authenticationService.SignUp(signUpRequest));
    }
    @PostMapping("/signin")
    public ResponseEntity<JwtAuthenticationResponse> SignIn(@RequestBody SigninRequest signinRequest) {
        return ResponseEntity.ok(authenticationService.SignIn(signinRequest)) ;
    }

    @PostMapping("/refresh")
    public ResponseEntity<JwtAuthenticationResponse> refresh(@RequestBody RefreshTokenRequest refreshTokenRequest) {
        return ResponseEntity.ok(authenticationService.refreshToken(refreshTokenRequest)) ;
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<String> forgotPassword(@RequestBody ForgotPasswordRequest request) {
        authenticationService.createResetPasswordToken(request.getEmail());
        return ResponseEntity.ok("Un e-mail de réinitialisation a été envoyé si l'adresse existe dans nos systèmes.");
    }
    @PostMapping("/reset-password")
    public ResponseEntity<String> resetPassword(@RequestBody ResetPasswordRequest request) {
        authenticationService.resetPassword(request.getToken(), request.getNewPassword());
        return ResponseEntity.ok("Mot de passe réinitialisé avec succès !");
    }

    @PutMapping("/profile")
    public ResponseEntity<UserDto> updateProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            @ModelAttribute EditProfileRequest request,
            @RequestPart(value = "image", required = false) MultipartFile image
    ) {
        String email = userDetails.getUsername();
        User updatedUser = authenticationService.editProfile(email, request, image);

        return ResponseEntity.ok(new UserDto(
                updatedUser.getId(),
                updatedUser.getNom(),
                updatedUser.getPrenom(),
                updatedUser.getTelephone(),
                updatedUser.getEmail(),
                updatedUser.getImage(),
                updatedUser.getAdresse()
        ));
    }



    @GetMapping("/profile")
    public ResponseEntity<UserDto> getProfile(@AuthenticationPrincipal UserDetails userDetails) {
        String email = userDetails.getUsername();
        User user = authenticationService.findByEmail(email); // méthode à créer si besoin
        UserDto dto = new UserDto(
                user.getId(),
                user.getNom(),
                user.getPrenom(),
                user.getTelephone(),
                user.getEmail(),
                user.getImage(),
                user.getAdresse()
        );
        return ResponseEntity.ok(dto);
    }




}
