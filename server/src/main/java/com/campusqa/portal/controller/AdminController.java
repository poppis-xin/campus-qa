package com.campusqa.portal.controller;

import com.campusqa.portal.dto.AdminCommentResponse;
import com.campusqa.portal.dto.AdminDashboardResponse;
import com.campusqa.portal.dto.AdminPostResponse;
import com.campusqa.portal.dto.AuthLoginRequest;
import com.campusqa.portal.dto.AuthResponse;
import com.campusqa.portal.dto.ReviewPostRequest;
import com.campusqa.portal.dto.SiteSettingRequest;
import com.campusqa.portal.dto.SiteSettingResponse;
import com.campusqa.portal.dto.VideoRequest;
import com.campusqa.portal.dto.VideoResponse;
import com.campusqa.portal.service.AdminService;
import com.campusqa.portal.service.AuthService;
import com.campusqa.portal.service.PostService;
import com.campusqa.portal.service.SettingService;
import com.campusqa.portal.service.VideoService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AuthService authService;
    private final AdminService adminService;
    private final VideoService videoService;
    private final PostService postService;
    private final SettingService settingService;

    public AdminController(
        AuthService authService,
        AdminService adminService,
        VideoService videoService,
        PostService postService,
        SettingService settingService
    ) {
        this.authService = authService;
        this.adminService = adminService;
        this.videoService = videoService;
        this.postService = postService;
        this.settingService = settingService;
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody AuthLoginRequest request) {
        return authService.adminLogin(request);
    }

    @GetMapping("/dashboard")
    @PreAuthorize("hasRole('ADMIN')")
    public AdminDashboardResponse dashboard() {
        return adminService.getDashboard();
    }

    @GetMapping("/videos")
    @PreAuthorize("hasRole('ADMIN')")
    public List<VideoResponse> videos() {
        return videoService.listAllVideos();
    }

    @PostMapping("/videos")
    @PreAuthorize("hasRole('ADMIN')")
    public VideoResponse createVideo(@Valid @RequestBody VideoRequest request) {
        return videoService.createVideo(request);
    }

    @PutMapping("/videos/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public VideoResponse updateVideo(@PathVariable Long id, @Valid @RequestBody VideoRequest request) {
        return videoService.updateVideo(id, request);
    }

    @DeleteMapping("/videos/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void deleteVideo(@PathVariable Long id) {
        videoService.deleteVideo(id);
    }

    @PutMapping("/videos/{id}/feature")
    @PreAuthorize("hasRole('ADMIN')")
    public void featureVideo(@PathVariable Long id) {
        videoService.markAsFeatured(id);
    }

    @GetMapping("/posts")
    @PreAuthorize("hasRole('ADMIN')")
    public List<AdminPostResponse> posts(@RequestParam(required = false) String status) {
        return postService.listAdminPosts(status);
    }

    @GetMapping("/comments")
    @PreAuthorize("hasRole('ADMIN')")
    public List<AdminCommentResponse> comments(@RequestParam(required = false) String status) {
        return postService.listAdminComments(status);
    }

    @PutMapping("/posts/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public void reviewPost(@PathVariable Long id, @Valid @RequestBody ReviewPostRequest request) {
        postService.updatePostStatus(id, request.status());
    }

    @PutMapping("/posts/{id}/pin")
    @PreAuthorize("hasRole('ADMIN')")
    public void pinPost(@PathVariable Long id) {
        postService.pinPost(id);
    }

    @DeleteMapping("/comments/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void deleteComment(@PathVariable Long id) {
        postService.deleteComment(id);
    }

    @GetMapping("/settings")
    @PreAuthorize("hasRole('ADMIN')")
    public List<SiteSettingResponse> settings() {
        return settingService.listSettings();
    }

    @PutMapping("/settings")
    @PreAuthorize("hasRole('ADMIN')")
    public List<SiteSettingResponse> updateSettings(@Valid @RequestBody List<SiteSettingRequest> request) {
        return settingService.saveSettings(request);
    }
}
