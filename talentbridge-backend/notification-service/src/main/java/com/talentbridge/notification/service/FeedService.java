package com.talentbridge.notification.service;

import com.talentbridge.notification.dto.FeedPostRequest;
import com.talentbridge.notification.dto.FeedPostResponse;
import com.talentbridge.notification.entity.FeedPost;
import com.talentbridge.notification.repository.FeedPostRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class FeedService {

    private final FeedPostRepository feedPostRepository;

    public FeedService(FeedPostRepository feedPostRepository) {
        this.feedPostRepository = feedPostRepository;
    }

    public Page<FeedPostResponse> list(Pageable pageable) {
        return feedPostRepository.findAllByOrderByCreatedAtDesc(pageable).map(FeedPostResponse::from);
    }

    @Transactional
    public FeedPostResponse create(String authorId, FeedPostRequest request) {
        FeedPost post = FeedPost.builder().authorId(authorId).content(request.content()).build();
        return FeedPostResponse.from(feedPostRepository.save(post));
    }
}
