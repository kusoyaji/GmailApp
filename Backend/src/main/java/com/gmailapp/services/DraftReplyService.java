package com.gmailapp.services;

import com.gmailapp.entities.DraftReply;

import java.util.List;

public interface DraftReplyService {

    DraftReply createDraftReply(DraftReply draftReply);

    List<DraftReply> getDraftRepliesByEmailId(String emailId);

    void approveDraftReply(String draftReplyId);

    void sendDraftReply(String draftReplyId);
}
