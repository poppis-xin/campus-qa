package com.campusqa.portal.controller;

import com.campusqa.portal.dto.VideoResponse;
import com.campusqa.portal.service.VideoService;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/videos")
public class VideoController {

    private final VideoService videoService;

    public VideoController(VideoService videoService) {
        this.videoService = videoService;
    }

    @GetMapping
    public List<VideoResponse> listVideos() {
        return videoService.listPublishedVideos();
    }

    @GetMapping("/featured")
    public VideoResponse getFeaturedVideo() {
        return videoService.getFeaturedVideo();
    }
}
