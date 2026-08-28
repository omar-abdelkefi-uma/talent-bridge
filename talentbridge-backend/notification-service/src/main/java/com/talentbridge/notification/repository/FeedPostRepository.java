package com.talentbridge.notification.repository;

import com.talentbridge.notification.entity.FeedPost;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FeedPostRepository extends JpaRepository<FeedPost, String> {
    Page<FeedPost> findAllByOrderByCreatedAtDesc(Pageable pageable);
}
