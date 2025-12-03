package com.gmailapp.services.impl;

import com.gmailapp.entities.DraftReply;
import com.gmailapp.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.gmailapp.repository.DraftReplyRepository;
import com.gmailapp.services.DraftReplyService;

import java.util.List;

@Service
@Transactional
public class DraftReplyServiceImpl implements DraftReplyService {

    private final DraftReplyRepository draftReplyRepository;

    public DraftReplyServiceImpl(DraftReplyRepository draftReplyRepository) {
        this.draftReplyRepository = draftReplyRepository;
    }

    @Override
    public DraftReply createDraftReply(DraftReply draftReply) {
        return draftReplyRepository.save(draftReply);
    }

    @Override
    @Transactional(readOnly = true)
    public List<DraftReply> getDraftRepliesByEmailId(String emailId) {
        return draftReplyRepository.findByEmailId(emailId);
    }

    @Override
    public void approveDraftReply(String draftReplyId) {
        DraftReply draftReply = draftReplyRepository.findById(draftReplyId)
                .orElseThrow(() -> new ResourceNotFoundException("Draft reply not found"));
        draftReply.approve();
        draftReplyRepository.save(draftReply);
    }

    @Override
    public void sendDraftReply(String draftReplyId) {
        DraftReply draftReply = draftReplyRepository.findById(draftReplyId)
                .orElseThrow(() -> new ResourceNotFoundException("Draft reply not found"));
        draftReply.markAsSent();
        draftReplyRepository.save(draftReply);
    }
}
