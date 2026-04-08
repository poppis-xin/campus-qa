package com.campusqa.portal.service;

import com.campusqa.portal.dto.AdminDashboardResponse;
import com.campusqa.portal.dto.VideoResponse;
import com.campusqa.portal.repository.DemoVideoRepository;
import org.springframework.stereotype.Service;

@Service
public class AdminService {

    private final PostService postService;
    private final VideoService videoService;
    private final DemoVideoRepository demoVideoRepository;

    public AdminService(
        PostService postService,
        VideoService videoService,
        DemoVideoRepository demoVideoRepository
    ) {
        this.postService = postService;
        this.videoService = videoService;
        this.demoVideoRepository = demoVideoRepository;
    }

    public AdminDashboardResponse getDashboard() {
        String featuredTitle = "暂无推荐视频";
        if (!demoVideoRepository.findAll().isEmpty()) {
            try {
                VideoResponse featured = videoService.getFeaturedVideo();
                featuredTitle = featured.title();
            } catch (Exception ignored) {
                featuredTitle = "暂无推荐视频";
            }
        }
        return new AdminDashboardResponse(
            postService.countAllPosts(),
            postService.countVisibleComments(),
            videoService.listPublishedVideos().size(),
            featuredTitle,
            postService.countPendingPosts()
        );
    }
}
