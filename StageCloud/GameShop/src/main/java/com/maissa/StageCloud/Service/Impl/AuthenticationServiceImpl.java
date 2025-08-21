package com.maissa.StageCloud.Service.Impl;

import com.maissa.StageCloud.Model.Role;
import com.maissa.StageCloud.Model.User;
import com.maissa.StageCloud.Repository.UserRepository;
import com.maissa.StageCloud.Service.AuthenticationService;
import com.maissa.StageCloud.Service.JWTService;
import com.maissa.StageCloud.dto.*;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthenticationServiceImpl implements AuthenticationService {

    private final UserRepository userRepository;

    private final PasswordEncoder passwordEncoder;

    private final AuthenticationManager authenticationManager;

    private final JWTService jwtService;

    private final EmailService emailService;


    public User SignUp(SignUpRequest signUpRequest) {
        // Vérifier si l'email existe déjà
        if (userRepository.existsByEmail(signUpRequest.getEmail())) {
            throw new RuntimeException("Cet email est déjà utilisé !");
        }

        User user = new User();
        user.setEmail(signUpRequest.getEmail());
        user.setNom(signUpRequest.getNom());
        user.setPrenom(signUpRequest.getPrenom());
        user.setTelephone(signUpRequest.getTelephone());
        user.setRole(Role.USER);
        user.setMdp(passwordEncoder.encode(signUpRequest.getPassword()));
        user.setResetPasswordToken(null);
        user.setResetPasswordTokenExpiry(null);

        return userRepository.save(user);
    }

    public JwtAuthenticationResponse SignIn(SigninRequest signinRequest) {

        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(signinRequest.getEmail(), signinRequest.getPassword())
            );
        } catch (Exception ex) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Email ou mot de passe invalide");
        }

        var user = userRepository.findByEmail(signinRequest.getEmail()).orElseThrow(()->new IllegalArgumentException("invalid Email or password"));
        var  jwt=jwtService.generateToken(user);
        var refreshToken=jwtService.generateRefreshToken(new HashMap<>(),user);

        JwtAuthenticationResponse jwtAuthenticationResponse=new JwtAuthenticationResponse();
        jwtAuthenticationResponse.setToken(jwt);
        jwtAuthenticationResponse.setRefreshToken(refreshToken);
        return jwtAuthenticationResponse;

    }

    public JwtAuthenticationResponse refreshToken(RefreshTokenRequest refreshTokenRequest) {
        String userEmail=jwtService.extractUsername(refreshTokenRequest.getToken());
        User user=userRepository.findByEmail(userEmail).orElseThrow();
        if(jwtService.IsTokenValid(refreshTokenRequest.getToken(),user)){
            var jwt=jwtService.generateToken(user);
            JwtAuthenticationResponse jwtAuthenticationResponse=new JwtAuthenticationResponse();
            jwtAuthenticationResponse.setToken(jwt);
            jwtAuthenticationResponse.setRefreshToken(refreshTokenRequest.getToken());
            return jwtAuthenticationResponse;

        }
        return null;
    }

    @Transactional
    public String createResetPasswordToken(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Aucun utilisateur trouvé pour cet email."));

        String token = UUID.randomUUID().toString();
        user.setResetPasswordToken(token);
        user.setResetPasswordTokenExpiry(LocalDateTime.now().plusHours(1));

        userRepository.save(user);

        // Construire le lien de réinitialisation
        String resetLink = "http://localhost:3000/reset-password?token=" + token;

        // Envoyer l'e-mail
        String subject = "Réinitialisation de votre mot de passe";
        String body = "Bonjour " + user.getPrenom() + ",\n\n"
                + "Pour réinitialiser votre mot de passe, cliquez sur le lien suivant :\n"
                + resetLink + "\n\n"
                + "Ce lien expirera dans 1 heure.\n\n"
                + "Cordialement,\nGameHub";

        emailService.sendEmail(user.getEmail(), subject, body);

        return token;
    }

    // ✅ 5️⃣ Reset password (validation du token et changement du mot de passe)
    @Transactional
    public void resetPassword(String token, String newPassword) {
        User user = userRepository.findByResetPasswordToken(token)
                .orElseThrow(() -> new RuntimeException("Token invalide."));

        if (user.getResetPasswordTokenExpiry() == null || user.getResetPasswordTokenExpiry().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Le token a expiré.");
        }

        user.setMdp(passwordEncoder.encode(newPassword));
        user.setResetPasswordToken(null);
        user.setResetPasswordTokenExpiry(null);

        userRepository.save(user);
    }

    @Transactional
    public User editProfile(String email, EditProfileRequest request, MultipartFile image) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé."));

        // Vérifier unicité email si modifié
        if (request.getEmail() != null && !request.getEmail().equals(user.getEmail())) {
            if (userRepository.existsByEmail(request.getEmail())) {
                throw new RuntimeException("Cet email est déjà utilisé !");
            }
            user.setEmail(request.getEmail());
        }

        if (request.getNom() != null) user.setNom(request.getNom());
        if (request.getPrenom() != null) user.setPrenom(request.getPrenom());

        if (request.getPhone() != null && !request.getPhone().isBlank()) {
            try {
                user.setTelephone(Integer.parseInt(request.getPhone()));
            } catch (NumberFormatException ex) {
                throw new RuntimeException("Le numéro de téléphone doit être un entier valide.");
            }
        }

        if (request.getAdresse() != null) user.setAdresse(request.getAdresse());

        // Upload image si présente
        if (image != null && !image.isEmpty()) {
            String imagePath = saveImage(image);
            user.setImage(imagePath);
        }

        return userRepository.save(user);
    }



    public User findByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
    }

    public String saveImage(MultipartFile image) {
        try {
            // Dossier dans src/main/resources/public/assets/uploads
            //Path uploadPath = Paths.get("src/main/resources/public/assets/uploads");
            //Dosier monté
            Path uploadPath = Paths.get("uploads");
            // Créer les dossiers si absents
            Files.createDirectories(uploadPath);

            // Nom unique
            String filename = UUID.randomUUID() + "_" + image.getOriginalFilename();

            // Copier l'image
            Path filePath = uploadPath.resolve(filename);
            Files.copy(image.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            // Chemin relatif pour frontend local
//            return "/assets/uploads/" + filename;
            return "/uploads/" + filename;//Docker

        } catch (IOException e) {
            throw new RuntimeException("Erreur lors de l'enregistrement de l'image", e);
        }
    }





}
