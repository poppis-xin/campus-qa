package com.campusqa.portal.service;

import com.campusqa.portal.dto.SiteSettingRequest;
import com.campusqa.portal.dto.SiteSettingResponse;
import com.campusqa.portal.entity.SiteSetting;
import com.campusqa.portal.repository.SiteSettingRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SettingService {

    private final SiteSettingRepository siteSettingRepository;
    private final DtoMapper dtoMapper;

    public SettingService(SiteSettingRepository siteSettingRepository, DtoMapper dtoMapper) {
        this.siteSettingRepository = siteSettingRepository;
        this.dtoMapper = dtoMapper;
    }

    public String findValue(String key, String fallback) {
        return siteSettingRepository.findBySettingKey(key)
            .map(SiteSetting::getSettingValue)
            .orElse(fallback);
    }

    public List<SiteSettingResponse> listSettings() {
        return siteSettingRepository.findAll().stream()
            .map(dtoMapper::toSiteSettingResponse)
            .toList();
    }

    @Transactional
    public List<SiteSettingResponse> saveSettings(List<SiteSettingRequest> requests) {
        for (SiteSettingRequest request : requests) {
            SiteSetting setting = siteSettingRepository.findBySettingKey(request.settingKey())
                .orElseGet(SiteSetting::new);
            setting.setSettingKey(request.settingKey());
            setting.setSettingValue(request.settingValue());
            siteSettingRepository.save(setting);
        }
        return listSettings();
    }
}
