package com.onlinepharmacy.medicare.service;

import com.onlinepharmacy.medicare.model.SystemConfig;
import com.onlinepharmacy.medicare.repository.SystemConfigRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class SystemConfigService {

    private final SystemConfigRepository configRepository;

    private static final Map<String, String> DEFAULTS = Map.of(
            "delivery_charge", "5.00",
            "tax_rate", "0",
            "discount_percent", "0"
    );

    public Map<String, String> getAll() {
        Map<String, String> result = new HashMap<>(DEFAULTS);
        configRepository.findAll().forEach(c -> result.put(c.getConfigKey(), c.getConfigValue() != null ? c.getConfigValue() : ""));
        return result;
    }

    @Transactional
    public void save(String key, String value) {
        configRepository.findByConfigKey(key)
                .ifPresentOrElse(
                        c -> { c.setConfigValue(value); configRepository.save(c); },
                        () -> configRepository.save(SystemConfig.builder().configKey(key).configValue(value).build())
                );
    }

    @Transactional
    public void saveAll(Map<String, String> config) {
        if (config == null) return;
        config.forEach(this::save);
    }
}
