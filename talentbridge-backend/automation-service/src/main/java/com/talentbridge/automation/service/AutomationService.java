package com.talentbridge.automation.service;

import com.talentbridge.automation.client.N8nClient;
import com.talentbridge.automation.dto.RunResponse;
import com.talentbridge.automation.dto.WebhookCallbackRequest;
import com.talentbridge.automation.entity.AutomationRun;
import com.talentbridge.automation.entity.AutomationStep;
import com.talentbridge.automation.entity.RunStatus;
import com.talentbridge.automation.entity.StepStatus;
import com.talentbridge.automation.repository.AutomationRunRepository;
import com.talentbridge.common.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
public class AutomationService {

    private final AutomationRunRepository runRepository;
    private final N8nClient n8nClient;

    public AutomationService(AutomationRunRepository runRepository, N8nClient n8nClient) {
        this.runRepository = runRepository;
        this.n8nClient = n8nClient;
    }

    @Transactional
    public RunResponse startAutoApply(String userId) {
        AutomationRun run = runRepository.save(AutomationRun.builder().userId(userId).build());
        n8nClient.triggerAutoApply(run.getId(), userId);
        return RunResponse.from(run);
    }

    public List<RunResponse> myRuns(String userId) {
        return runRepository.findByUserIdOrderByStartedAtDesc(userId).stream()
                .map(RunResponse::from)
                .toList();
    }

    public RunResponse getRun(String id) {
        return runRepository.findById(id).map(RunResponse::from)
                .orElseThrow(() -> new ResourceNotFoundException("Automation run not found: " + id));
    }

    @Transactional
    public void handleCallback(WebhookCallbackRequest callback) {
        AutomationRun run = runRepository.findById(callback.runId())
                .orElseThrow(() -> new ResourceNotFoundException("Automation run not found: " + callback.runId()));

        run.getSteps().add(AutomationStep.builder()
                .run(run)
                .name(callback.stepName())
                .detail(callback.detail())
                .status(callback.status())
                .build());

        if (callback.status() == StepStatus.FAILED) {
            run.setStatus(RunStatus.FAILED);
            run.setCompletedAt(Instant.now());
        } else if ("APPLICATION_SUBMITTED".equals(callback.stepName()) && callback.status() == StepStatus.DONE) {
            run.setStatus(RunStatus.COMPLETED);
            run.setCompletedAt(Instant.now());
        }

        runRepository.save(run);
    }
}
