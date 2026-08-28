package com.talentbridge.notification.service;

import com.talentbridge.notification.dto.MessageRequest;
import com.talentbridge.notification.dto.MessageResponse;
import com.talentbridge.notification.entity.Message;
import com.talentbridge.notification.repository.MessageRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class MessageService {

    private final MessageRepository messageRepository;

    public MessageService(MessageRepository messageRepository) {
        this.messageRepository = messageRepository;
    }

    public List<MessageResponse> conversation(String userA, String userB) {
        return messageRepository.findConversation(userA, userB).stream()
                .map(MessageResponse::from)
                .toList();
    }

    @Transactional
    public MessageResponse send(String senderId, MessageRequest request) {
        Message message = Message.builder()
                .senderId(senderId)
                .recipientId(request.recipientId())
                .content(request.content())
                .build();
        return MessageResponse.from(messageRepository.save(message));
    }
}
