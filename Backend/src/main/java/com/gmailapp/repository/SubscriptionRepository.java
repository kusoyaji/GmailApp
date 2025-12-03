package com.gmailapp.repository;


import com.gmailapp.entities.Subscription;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface SubscriptionRepository extends JpaRepository<Subscription, String> {

    Optional<Subscription> findByTier(String tier);

    Optional<Subscription> findByName(String name);
}
