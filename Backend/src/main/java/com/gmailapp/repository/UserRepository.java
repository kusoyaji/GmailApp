package com.gmailapp.repository;

import com.gmailapp.entities.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, String> {

    Optional<User> findByEmail(String email);

    Optional<User> findByOauthId(String oauthId);

    Boolean existsByEmail(String email);

    @Query("SELECT u FROM User u LEFT JOIN FETCH u.settings WHERE u.id = :id")
    Optional<User> findByIdWithSettings(String id);

    @Query("SELECT u FROM User u LEFT JOIN FETCH u.subscription WHERE u.email = :email")
    Optional<User> findByEmailWithSubscription(String email);
}
