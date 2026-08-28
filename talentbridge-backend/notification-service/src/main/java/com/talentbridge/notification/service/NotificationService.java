package com.talentbridge.notification.service;

import com.talentbridge.common.exception.ResourceNotFoundException;
import com.talentbridge.notification.dto.NotificationResponse;
import com.talentbridge.notification.entity.Notification;
import com.talentbridge.notification.repository.NotificationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;

    public NotificationService(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    public List<NotificationResponse> mine(String userId) {
        return notificationRepository.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(NotificationResponse::from)
                .toList();
    }

    @Transactional
    public NotificationResponse create(String userId, String type, String message) {
        Notification notification = Notification.builder().userId(userId).type(type).message(message).build();
        return NotificationResponse.from(notificationRepository.save(notification));
    }

    @Transactional
    public NotificationResponse markRead(String userId, String id) {
        Notification notification = notificationRepository.findById(id)
                .filter(n -> n.getUserId().equals(userId))
                .orElseThrow(() -> new ResourceNotFoundException("Notification not found: " + id));
        notification.setRead(true);
        return NotificationResponse.from(notificationRepository.save(notification));
    }
}
