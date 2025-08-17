package com.maissa.StageCloud.Service.Impl;

import com.maissa.StageCloud.Service.JWTService;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import  java.util.Date;
import java.security.Key;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

@Service
public class JWTServiceImpl implements JWTService {


    public String generateToken(UserDetails userDetails) {
        Map<String, Object> claims = new HashMap<>();
        claims.put("role", userDetails.getAuthorities().stream().findFirst().get().getAuthority());

        return Jwts.builder()
                .setClaims(claims)
                .setSubject(userDetails.getUsername())
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis() + 1000 * 60* 60 * 24))
                .signWith(getSigninKey(), SignatureAlgorithm.HS256)
                .compact();
    }



    public String generateRefreshToken(Map<String,Object> extraClaims,UserDetails userDetails)
    {
        return Jwts.builder().setClaims(extraClaims).setSubject(userDetails.getUsername())
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis()+604800000))
                .signWith(getSigninKey(), SignatureAlgorithm.HS256)
                .compact();
    }
    public String extractRole(String token) {
        final Claims claims = extractAllClaims(token);
        return claims.get("role", String.class);
    }


//particular claim
    private <T> T extractClaim(String token, Function<Claims,T> claimsResolver)
    {
        final Claims claims=extractAllClaims(token);
        return claimsResolver.apply(claims);

    }
    public String extractUsername(String token)
    {
        return extractClaim(token, Claims::getSubject);
    }

    private Key getSigninKey()
    {
        byte[] key = Decoders.BASE64.decode("QXV0aCEhbWFpc3NhU3RhZ2VDbG91ZFNpZ25pbktleSEh");
        return Keys.hmacShaKeyFor(key);
    }

    //allclaims
private Claims extractAllClaims(String token )
{
    return Jwts.parser().setSigningKey(getSigninKey()).build().parseClaimsJws(token).getBody();
}

public boolean IsTokenValid(String token ,UserDetails userDetails)
{
    final String username=extractUsername(token);
    return (username.equals(userDetails.getUsername())  && !isTokenExpired(token)) ;
}


    private boolean isTokenExpired(String token)
{
    return extractClaim(token, Claims::getExpiration).before(new Date());
}



     
}
