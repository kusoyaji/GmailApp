package com.gmailapp.repository;


import com.gmailapp.entities.DraftReply;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DraftReplyRepository extends JpaRepository<DraftReply, String> {

    List<DraftReply> findByEmailId(String emailId);

    List<DraftReply> findByEmailIdAndIsApprovedFalse(String emailId);

    List<DraftReply> findByEmailIdAndIsSentTrue(String emailId);
}
