package com.talentbridge.user.service;

import com.talentbridge.user.dto.ResumeResponse;
import com.talentbridge.user.dto.ResumeUpdateRequest;
import com.talentbridge.user.entity.Resume;
import com.talentbridge.user.repository.ResumeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ResumeService {

    private final ResumeRepository resumeRepository;

    public ResumeService(ResumeRepository resumeRepository) {
        this.resumeRepository = resumeRepository;
    }

    public ResumeResponse getResume(String userId) {
        return resumeRepository.findById(userId)
                .map(ResumeResponse::from)
                .orElse(new ResumeResponse(userId, null, null, null));
    }

    @Transactional
    public ResumeResponse upsert(String userId, ResumeUpdateRequest request) {
        Resume resume = resumeRepository.findById(userId)
                .orElse(Resume.builder().userId(userId).build());
        resume.setContentJson(request.contentJson());
        resume.setFileName(request.fileName());
        return ResumeResponse.from(resumeRepository.save(resume));
    }
}
