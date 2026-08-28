package com.talentbridge.automation.repository;

import com.talentbridge.automation.entity.AutomationRun;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AutomationRunRepository extends JpaRepository<AutomationRun, String> {
    List<AutomationRun> findByUserIdOrderByStartedAtDesc(String userId);
}
