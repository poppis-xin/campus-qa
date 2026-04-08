package com.campusqa.portal.controller;

import com.campusqa.portal.dto.SiteAboutResponse;
import com.campusqa.portal.dto.SiteHomeResponse;
import com.campusqa.portal.service.SiteService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/site")
public class SiteController {

    private final SiteService siteService;

    public SiteController(SiteService siteService) {
        this.siteService = siteService;
    }

    @GetMapping("/home")
    public SiteHomeResponse home() {
        return siteService.getHomeData();
    }

    @GetMapping("/about")
    public SiteAboutResponse about() {
        return siteService.getAboutData();
    }
}
