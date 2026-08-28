package com.talentbridge.user.service;

import com.talentbridge.common.exception.ResourceNotFoundException;
import com.talentbridge.user.dto.CoverLetterRequest;
import com.talentbridge.user.dto.CoverLetterResponse;
import com.talentbridge.user.entity.CoverLetter;
import com.talentbridge.user.repository.CoverLetterRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CoverLetterService {

    private final CoverLetterRepository coverLetterRepository;

    public CoverLetterService(CoverLetterRepository coverLetterRepository) {
        this.coverLetterRepository = coverLetterRepository;
    }

    public List<CoverLetterResponse> list(String userId) {
        return coverLetterRepository.findByUserIdOrderByUpdatedAtDesc(userId).stream()
                .map(CoverLetterResponse::from)
                .toList();
    }

    @Transactional
    public CoverLetterResponse create(String userId, CoverLetterRequest request) {
        CoverLetter coverLetter = CoverLetter.builder()
                .userId(userId)
                .jobTitle(request.jobTitle())
                .companyName(request.companyName())
                .content(request.content())
                .build();
        return CoverLetterResponse.from(coverLetterRepository.save(coverLetter));
    }

    @Transactional
    public CoverLetterResponse update(String userId, String id, CoverLetterRequest request) {
        CoverLetter coverLetter = coverLetterRepository.findById(id)
                .filter(c -> c.getUserId().equals(userId))
                .orElseThrow(() -> new ResourceNotFoundException("Cover letter not found: " + id));
        coverLetter.setJobTitle(request.jobTitle());
        coverLetter.setCompanyName(request.companyName());
        coverLetter.setContent(request.content());
        return CoverLetterResponse.from(coverLetterRepository.save(coverLetter));
    }

    @Transactional
    public void delete(String userId, String id) {
        CoverLetter coverLetter = coverLetterRepository.findById(id)
                .filter(c -> c.getUserId().equals(userId))
                .orElseThrow(() -> new ResourceNotFoundException("Cover letter not found: " + id));
        coverLetterRepository.delete(coverLetter);
    }
}
