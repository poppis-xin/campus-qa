package com.campusqa.portal.controller;

import com.campusqa.portal.dto.ApiPageResponse;
import com.campusqa.portal.dto.CommentCreateRequest;
import com.campusqa.portal.dto.PostCreateRequest;
import com.campusqa.portal.dto.PostDetailResponse;
import com.campusqa.portal.dto.PostSummaryResponse;
import com.campusqa.portal.entity.UserAccount;
import com.campusqa.portal.service.CurrentUserService;
import com.campusqa.portal.service.PostService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/community")
public class CommunityController {

    private final PostService postService;
    private final CurrentUserService currentUserService;

    public CommunityController(PostService postService, CurrentUserService currentUserService) {
        this.postService = postService;
        this.currentUserService = currentUserService;
    }

    @GetMapping("/posts")
    public ApiPageResponse<PostSummaryResponse> listPosts(
        @RequestParam(required = false) String keyword,
        @RequestParam(required = false) String category,
        @RequestParam(defaultValue = "latest") String sort,
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size
    ) {
        return postService.listPublicPosts(keyword, category, sort, page, size);
    }

    @GetMapping("/posts/{id}")
    public PostDetailResponse postDetail(@PathVariable Long id) {
        return postService.getPublicPostDetail(id);
    }

    @PostMapping("/posts")
    public PostSummaryResponse createPost(@Valid @RequestBody PostCreateRequest request) {
        UserAccount user = currentUserService.requireCurrentUser();
        return postService.createPost(user, request);
    }

    @PostMapping("/posts/{id}/comments")
    public void createComment(@PathVariable Long id, @Valid @RequestBody CommentCreateRequest request) {
        UserAccount user = currentUserService.requireCurrentUser();
        postService.createComment(user, id, request);
    }
}
