package com.maissa.StageCloud.Service;


import com.maissa.StageCloud.Model.User;
import com.maissa.StageCloud.dto.*;
import org.springframework.web.multipart.MultipartFile;

public interface AuthenticationService {

    User SignUp(SignUpRequest signUpRequest);

    JwtAuthenticationResponse SignIn(SigninRequest signinRequest);

    JwtAuthenticationResponse refreshToken(RefreshTokenRequest refreshTokenRequest);

    String createResetPasswordToken(String email);

    void resetPassword(String token, String newPassword);

    User editProfile(String email, EditProfileRequest request, MultipartFile image);
    User findByEmail(String email);

}
