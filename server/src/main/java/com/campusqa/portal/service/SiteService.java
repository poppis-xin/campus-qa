package com.campusqa.portal.service;

import com.campusqa.portal.dto.SiteAboutResponse;
import com.campusqa.portal.dto.SiteHomeResponse;
import com.campusqa.portal.dto.VideoResponse;
import com.campusqa.portal.entity.VideoStatus;
import com.campusqa.portal.repository.DemoVideoRepository;
import java.util.Arrays;
import org.springframework.stereotype.Service;

@Service
public class SiteService {

    private final VideoService videoService;
    private final PostService postService;
    private final SettingService settingService;
    private final DemoVideoRepository demoVideoRepository;

    public SiteService(
        VideoService videoService,
        PostService postService,
        SettingService settingService,
        DemoVideoRepository demoVideoRepository
    ) {
        this.videoService = videoService;
        this.postService = postService;
        this.settingService = settingService;
        this.demoVideoRepository = demoVideoRepository;
    }

    public SiteHomeResponse getHomeData() {
        String title = settingService.findValue("home.hero.title", "校园交流与小程序演示平台");
        String subtitle = settingService.findValue("home.hero.subtitle", "展示 Campus QA 项目成果和社区互动能力");
        String primaryButton = settingService.findValue("home.hero.primaryButton", "查看演示");
        String secondaryButton = settingService.findValue("home.hero.secondaryButton", "进入社区");

        VideoResponse featuredVideo;
        if (demoVideoRepository.findByStatusOrderBySortOrderAsc(VideoStatus.PUBLISHED).isEmpty()) {
            featuredVideo = null;
        } else {
            featuredVideo = videoService.getFeaturedVideo();
        }

        return new SiteHomeResponse(
            title,
            subtitle,
            primaryButton,
            secondaryButton,
            featuredVideo,
            postService.listHotPosts(6)
        );
    }

    public SiteAboutResponse getAboutData() {
        String summary = settingService.findValue(
            "about.summary",
            "Campus QA 是面向校园场景的项目展示与互动平台，聚焦成果讲解、小程序演示和社区运营。"
        );
        return new SiteAboutResponse(
            settingService.findValue("about.title", "Campus QA 项目介绍"),
            summary,
            Arrays.asList(
                "课程设计答辩展示",
                "校园活动问答讨论",
                "小程序交互体验分享",
                "项目阶段成果归档"
            ),
            Arrays.asList(
                "Next.js + Tailwind",
                "Spring Boot",
                "Spring Security + JWT",
                "MySQL"
            )
        );
    }
}
