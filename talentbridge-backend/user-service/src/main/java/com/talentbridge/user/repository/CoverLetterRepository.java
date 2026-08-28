package com.talentbridge.user.repository;

import com.talentbridge.user.entity.CoverLetter;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CoverLetterRepository extends JpaRepository<CoverLetter, String> {
    List<CoverLetter> findByUserIdOrderByUpdatedAtDesc(String userId);
}
