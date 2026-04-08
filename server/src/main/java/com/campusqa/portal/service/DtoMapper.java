package com.campusqa.portal.service;

import com.campusqa.portal.dto.AdminCommentResponse;
import com.campusqa.portal.dto.AdminPostResponse;
import com.campusqa.portal.dto.CommentResponse;
import com.campusqa.portal.dto.PostDetailResponse;
import com.campusqa.portal.dto.PostSummaryResponse;
import com.campusqa.portal.dto.SiteSettingResponse;
import com.campusqa.portal.dto.VideoResponse;
import com.campusqa.portal.entity.CommunityPost;
import com.campusqa.portal.entity.PostComment;
import com.campusqa.portal.entity.SiteSetting;
import com.campusqa.portal.entity.DemoVideo;
import java.util.List;
import org.springframework.stereotype.Component;

@Component
public class DtoMapper {

    public VideoResponse toVideoResponse(DemoVideo video) {
        return new VideoResponse(
            video.getId(),
            video.getTitle(),
            video.getSubtitle(),
            video.getDescription(),
            video.getCoverUrl(),
            video.getVideoUrl(),
            video.getDemoType(),
            video.getStatus().name(),
            video.isFeatured(),
            video.getSortOrder(),
            video.getUpdatedAt().toString()
        );
    }

    public PostSummaryResponse toPostSummaryResponse(CommunityPost post) {
        String excerpt = post.getContent().length() > 80
            ? post.getContent().substring(0, 80) + "..."
            : post.getContent();
        return new PostSummaryResponse(
            post.getId(),
            post.getTitle(),
            excerpt,
            post.getCategory(),
            post.getTags(),
            post.getAuthor().getNickname(),
            post.getCreatedAt().toString(),
            post.getViewCount(),
            post.getLikeCount(),
            post.getCommentCount(),
            post.getStatus().name(),
            post.isPinned()
        );
    }

    public AdminPostResponse toAdminPostResponse(CommunityPost post) {
        String excerpt = post.getContent().length() > 120
            ? post.getContent().substring(0, 120) + "..."
            : post.getContent();
        return new AdminPostResponse(
            post.getId(),
            post.getTitle(),
            excerpt,
            post.getContent(),
            post.getCategory(),
            post.getTags(),
            post.getAuthor().getNickname(),
            post.getCreatedAt().toString(),
            post.getViewCount(),
            post.getLikeCount(),
            post.getCommentCount(),
            post.getStatus().name(),
            post.isPinned()
        );
    }

    public CommentResponse toCommentResponse(PostComment comment) {
        return new CommentResponse(
            comment.getId(),
            comment.getContent(),
            comment.getAuthor().getNickname(),
            comment.getCreatedAt().toString(),
            comment.getStatus().name()
        );
    }

    public AdminCommentResponse toAdminCommentResponse(PostComment comment) {
        return new AdminCommentResponse(
            comment.getId(),
            comment.getPost().getId(),
            comment.getPost().getTitle(),
            comment.getAuthor().getNickname(),
            comment.getContent(),
            comment.getStatus().name(),
            comment.getCreatedAt().toString()
        );
    }

    public PostDetailResponse toPostDetailResponse(CommunityPost post, List<PostComment> comments) {
        return new PostDetailResponse(
            post.getId(),
            post.getTitle(),
            post.getContent(),
            post.getCategory(),
            post.getTags(),
            post.getAuthor().getNickname(),
            post.getCreatedAt().toString(),
            post.getViewCount(),
            post.getLikeCount(),
            post.getCommentCount(),
            post.getStatus().name(),
            comments.stream().map(this::toCommentResponse).toList()
        );
    }

    public SiteSettingResponse toSiteSettingResponse(SiteSetting setting) {
        return new SiteSettingResponse(
            setting.getId(),
            setting.getSettingKey(),
            setting.getSettingValue()
        );
    }
}
