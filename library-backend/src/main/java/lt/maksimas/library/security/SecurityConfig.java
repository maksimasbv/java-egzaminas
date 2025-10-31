package lt.maksimas.library.security;

import com.nimbusds.jose.jwk.JWK;
import com.nimbusds.jose.jwk.JWKSet;
import com.nimbusds.jose.jwk.RSAKey;
import com.nimbusds.jose.jwk.source.ImmutableJWKSet;
import com.nimbusds.jose.jwk.source.JWKSource;
import com.nimbusds.jose.proc.SecurityContext;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.security.oauth2.server.resource.web.BearerTokenAuthenticationEntryPoint;
import org.springframework.security.oauth2.server.resource.web.access.BearerTokenAccessDeniedHandler;
import org.springframework.security.web.SecurityFilterChain;

import java.security.interfaces.RSAPrivateKey;
import java.security.interfaces.RSAPublicKey;
import java.time.Instant;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {
//    //Test for token generation
//    @PostConstruct
//    public void testJwtKeys() throws Exception {
//        RSAPublicKey pub = KeyUtil.getPublicKey();
//        RSAPrivateKey priv = KeyUtil.getPrivateKey();
//
//        JwtEncoder encoder = new NimbusJwtEncoder(new ImmutableJWKSet<>(new JWKSet(
//                new RSAKey.Builder(pub).privateKey(priv).build()
//        )));
//
//        JwtClaimsSet claims = JwtClaimsSet.builder()
//                .subject("test@example.com")
//                .issuedAt(Instant.now())
//                .expiresAt(Instant.now().plusSeconds(600))
//                .claim("scope", "USER")
//                .build();
//
//        String token = encoder.encode(JwtEncoderParameters.from(claims)).getTokenValue();
//        System.out.println("TOKEN:\n" + token);
//
//        JwtDecoder decoder = NimbusJwtDecoder.withPublicKey(pub).build();
//        Jwt decoded = decoder.decode(token);
//        System.out.println("DECODED SUBJECT: " + decoded.getSubject());
//    }


    @Value("${jwt.public-key-location}")
    private RSAPublicKey publicKey;

    @Value("${jwt.private-key-location}")
    private RSAPrivateKey privateKey;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .csrf(AbstractHttpConfigurer::disable)
                .httpBasic(Customizer.withDefaults())
                .oauth2ResourceServer(o -> o.jwt(Customizer.withDefaults()))
                .sessionManagement((session) -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .exceptionHandling((exceptions) -> exceptions
                        .authenticationEntryPoint(new BearerTokenAuthenticationEntryPoint())
                        .accessDeniedHandler(new BearerTokenAccessDeniedHandler()))
                .authorizeHttpRequests(authorize -> authorize
                                .requestMatchers(HttpMethod.POST, "/api/admin/books").permitAll()
                                .requestMatchers(HttpMethod.GET, "/api/admin/books/list").permitAll()
                                .requestMatchers(HttpMethod.DELETE, "/api/admin/books/{bookId}").permitAll()
                                .requestMatchers(HttpMethod.PUT, "/api/admin/books/{bookId}").hasAuthority("SCOPE_ROLE_ADMIN")
                                .requestMatchers(HttpMethod.GET, "/api/admin/users").permitAll()
                                .requestMatchers(HttpMethod.POST, "/api/admin/genres").permitAll()
                                .requestMatchers(HttpMethod.GET, "/api/admin/genres").permitAll()
                                .requestMatchers(HttpMethod.POST, "/api/user/reviews").permitAll()
                                .requestMatchers(HttpMethod.DELETE, "/api/admin/users/{userId}").hasAuthority("SCOPE_ROLE_ADMIN")
                                .requestMatchers(HttpMethod.POST, "/api/auth/**").permitAll()
                                .requestMatchers(HttpMethod.POST, "/api/auth/token").permitAll()
                                .requestMatchers(HttpMethod.GET, "/api/**").permitAll()
                                .requestMatchers(HttpMethod.POST, "/api/**").permitAll()
                                .requestMatchers(HttpMethod.PUT, "/api/**").permitAll()
                                .anyRequest().authenticated()
                        //.oauth2ResourceServer(oauth2 -> oauth2.jwt());
                );
        return http.build();
    }
//    @Bean
//    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
//        return http
//                .csrf(AbstractHttpConfigurer::disable)
//                .oauth2ResourceServer(o -> o.jwt(Customizer.withDefaults()))
//                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
//                .exceptionHandling(exceptions -> exceptions
//                        .authenticationEntryPoint(new BearerTokenAuthenticationEntryPoint())
//                        .accessDeniedHandler(new BearerTokenAccessDeniedHandler()))
//                .authorizeHttpRequests(authorize -> authorize
//                        .requestMatchers(HttpMethod.POST, "/api/auth/**").permitAll()
//                        .requestMatchers(HttpMethod.POST, "/api/auth/token").permitAll()
//                        .requestMatchers(HttpMethod.GET, "/api/excursions").permitAll()
//                        .anyRequest().authenticated())
//                .build();
//    }


    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public JwtEncoder jwtEncoder() throws Exception {
        JWK jwk = new RSAKey.Builder(KeyUtil.getPublicKey()).privateKey(KeyUtil.getPrivateKey()).build();
        JWKSource<SecurityContext> jwks = new ImmutableJWKSet<>(new JWKSet(jwk));

        return new NimbusJwtEncoder(jwks);
    }

    @Bean
    JwtDecoder jwtDecoder() throws Exception {
        return NimbusJwtDecoder.withPublicKey(KeyUtil.getPublicKey()).build();
    }
}
