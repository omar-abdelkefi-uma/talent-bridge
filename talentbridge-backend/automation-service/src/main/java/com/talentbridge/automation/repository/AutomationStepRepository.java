package com.talentbridge.automation.repository;

import com.talentbridge.automation.entity.AutomationStep;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AutomationStepRepository extends JpaRepository<AutomationStep, String> {
}
