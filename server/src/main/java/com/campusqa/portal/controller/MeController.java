package com.campusqa.portal.controller;

import com.campusqa.portal.dto.PostSummaryResponse;
import com.campusqa.portal.dto.ProfileResponse;
import com.campusqa.portal.entity.UserAccount;
import com.campusqa.portal.service.CurrentUserService;
import com.campusqa.portal.service.PostService;
import java.util.Collections;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/me")
public class MeController {

    private final CurrentUserService currentUserService;
    private final PostService postService;

    public MeController(CurrentUserService currentUserService, PostService postService) {
        this.currentUserService = currentUserService;
        this.postService = postService;
    }

    @GetMapping("/profile")
    public ProfileResponse profile() {
        UserAccount user = currentUserService.requireCurrentUser();
        return new ProfileResponse(
            user.getId(),
            user.getUsername(),
            user.getNickname(),
            user.getAvatarUrl(),
            user.getRole().name()
        );
    }

    @GetMapping("/posts")
    public List<PostSummaryResponse> myPosts() {
        UserAccount user = currentUserService.requireCurrentUser();
        return postService.listPostsByUser(user);
    }

    @GetMapping("/favorites")
    public List<Object> myFavorites() {
        return Collections.emptyList();
    }
}
