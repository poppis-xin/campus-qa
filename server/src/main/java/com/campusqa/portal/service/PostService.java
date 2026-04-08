package com.campusqa.portal.service;

import com.campusqa.portal.dto.AdminCommentResponse;
import com.campusqa.portal.dto.AdminPostResponse;
import com.campusqa.portal.dto.ApiPageResponse;
import com.campusqa.portal.dto.CommentCreateRequest;
import com.campusqa.portal.dto.PostCreateRequest;
import com.campusqa.portal.dto.PostDetailResponse;
import com.campusqa.portal.dto.PostSummaryResponse;
import com.campusqa.portal.entity.CommentStatus;
import com.campusqa.portal.entity.CommunityPost;
import com.campusqa.portal.entity.PostComment;
import com.campusqa.portal.entity.PostStatus;
import com.campusqa.portal.entity.UserAccount;
import com.campusqa.portal.exception.BadRequestException;
import com.campusqa.portal.exception.ForbiddenException;
import com.campusqa.portal.exception.NotFoundException;
import com.campusqa.portal.repository.CommunityPostRepository;
import com.campusqa.portal.repository.PostCommentRepository;
import java.util.Collections;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.util.HtmlUtils;

@Service
public class PostService {

    private final CommunityPostRepository communityPostRepository;
    private final PostCommentRepository postCommentRepository;
    private final DtoMapper dtoMapper;

    public PostService(
        CommunityPostRepository communityPostRepository,
        PostCommentRepository postCommentRepository,
        DtoMapper dtoMapper
    ) {
        this.communityPostRepository = communityPostRepository;
        this.postCommentRepository = postCommentRepository;
        this.dtoMapper = dtoMapper;
    }

    public ApiPageResponse<PostSummaryResponse> listPublicPosts(
        String keyword,
        String category,
        String sort,
        int page,
        int size
    ) {
        Pageable pageable = PageRequest.of(page, size, resolveSort(sort));
        Page<CommunityPost> postPage;
        boolean hasKeyword = keyword != null && !keyword.isBlank();
        boolean hasCategory = category != null && !category.isBlank();

        if (hasKeyword && hasCategory) {
            postPage = communityPostRepository.findByStatusAndCategoryContainingIgnoreCaseAndTitleContainingIgnoreCase(
                PostStatus.PUBLISHED,
                category.trim(),
                keyword.trim(),
                pageable
            );
        } else if (hasCategory) {
            postPage = communityPostRepository.findByStatusAndCategoryContainingIgnoreCase(
                PostStatus.PUBLISHED,
                category.trim(),
                pageable
            );
        } else if (hasKeyword) {
            postPage = communityPostRepository.findByStatusAndTitleContainingIgnoreCase(
                PostStatus.PUBLISHED,
                keyword.trim(),
                pageable
            );
        } else {
            postPage = communityPostRepository.findByStatus(PostStatus.PUBLISHED, pageable);
        }

        List<PostSummaryResponse> content = postPage.getContent().stream()
            .map(dtoMapper::toPostSummaryResponse)
            .toList();
        return new ApiPageResponse<>(content, page, size, postPage.getTotalElements());
    }

    @Transactional
    public PostDetailResponse getPublicPostDetail(Long id) {
        CommunityPost post = communityPostRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("Post not found"));
        if (post.getStatus() != PostStatus.PUBLISHED) {
            throw new NotFoundException("Post not published");
        }
        post.setViewCount(post.getViewCount() + 1);
        communityPostRepository.save(post);
        List<PostComment> comments = postCommentRepository.findByPostIdAndStatusOrderByCreatedAtAsc(id, CommentStatus.VISIBLE);
        return dtoMapper.toPostDetailResponse(post, comments);
    }

    @Transactional
    public PostSummaryResponse createPost(UserAccount user, PostCreateRequest request) {
        CommunityPost post = new CommunityPost();
        post.setAuthor(user);
        post.setTitle(sanitizeText(request.title()));
        post.setContent(sanitizeText(request.content()));
        post.setCategory(sanitizeText(request.category()));
        post.setTags(sanitizeTags(request.tags()));
        post.setStatus(PostStatus.PENDING);
        post.setPinned(false);
        post.setFeatured(false);
        post.setViewCount(0);
        post.setLikeCount(0);
        post.setCommentCount(0);
        communityPostRepository.save(post);
        return dtoMapper.toPostSummaryResponse(post);
    }

    @Transactional
    public void createComment(UserAccount user, Long postId, CommentCreateRequest request) {
        CommunityPost post = communityPostRepository.findById(postId)
            .orElseThrow(() -> new NotFoundException("Post not found"));
        if (post.getStatus() != PostStatus.PUBLISHED) {
            throw new BadRequestException("Post is not available for comments");
        }
        PostComment comment = new PostComment();
        comment.setPost(post);
        comment.setAuthor(user);
        comment.setContent(sanitizeText(request.content()));
        comment.setStatus(CommentStatus.VISIBLE);
        comment.setLikeCount(0);
        postCommentRepository.save(comment);

        post.setCommentCount(post.getCommentCount() + 1);
        communityPostRepository.save(post);
    }

    public List<PostSummaryResponse> listPostsByUser(UserAccount user) {
        return communityPostRepository.findByAuthorOrderByCreatedAtDesc(user).stream()
            .map(dtoMapper::toPostSummaryResponse)
            .toList();
    }

    @Transactional(readOnly = true)
    public List<AdminPostResponse> listAdminPosts(String status) {
        PostStatus target;
        if (status == null || status.isBlank()) {
            target = PostStatus.PENDING;
        } else {
            try {
                target = PostStatus.valueOf(status.trim().toUpperCase());
            } catch (IllegalArgumentException ex) {
                throw new BadRequestException("Invalid post status");
            }
        }
        return communityPostRepository.findByStatus(target, PageRequest.of(0, 200, Sort.by(Sort.Direction.DESC, "createdAt")))
            .getContent()
            .stream()
            .map(dtoMapper::toAdminPostResponse)
            .toList();
    }

    @Transactional(readOnly = true)
    public List<AdminCommentResponse> listAdminComments(String status) {
        if (status == null || status.isBlank()) {
            return postCommentRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(dtoMapper::toAdminCommentResponse)
                .toList();
        }
        CommentStatus target;
        try {
            target = CommentStatus.valueOf(status.trim().toUpperCase());
        } catch (IllegalArgumentException ex) {
            throw new BadRequestException("Invalid comment status");
        }
        return postCommentRepository.findByStatusOrderByCreatedAtDesc(target).stream()
            .map(dtoMapper::toAdminCommentResponse)
            .toList();
    }

    @Transactional
    public void updatePostStatus(Long postId, String status) {
        CommunityPost post = communityPostRepository.findById(postId)
            .orElseThrow(() -> new NotFoundException("Post not found"));
        PostStatus targetStatus;
        try {
            targetStatus = PostStatus.valueOf(status.trim().toUpperCase());
        } catch (IllegalArgumentException ex) {
            throw new BadRequestException("Invalid post status");
        }
        post.setStatus(targetStatus);
        communityPostRepository.save(post);
    }

    @Transactional
    public void pinPost(Long postId) {
        CommunityPost post = communityPostRepository.findById(postId)
            .orElseThrow(() -> new NotFoundException("Post not found"));
        post.setPinned(true);
        if (post.getStatus() != PostStatus.PUBLISHED) {
            post.setStatus(PostStatus.PUBLISHED);
        }
        communityPostRepository.save(post);
    }

    @Transactional
    public void deleteComment(Long commentId) {
        PostComment comment = postCommentRepository.findById(commentId)
            .orElseThrow(() -> new NotFoundException("Comment not found"));
        if (comment.getStatus() != CommentStatus.HIDDEN) {
            comment.setStatus(CommentStatus.HIDDEN);
        }
        CommunityPost post = comment.getPost();
        if (post.getCommentCount() > 0) {
            post.setCommentCount(post.getCommentCount() - 1);
        }
        communityPostRepository.save(post);
        postCommentRepository.save(comment);
    }

    public long countAllPosts() {
        return communityPostRepository.count();
    }

    public long countPendingPosts() {
        return communityPostRepository.findByStatus(PostStatus.PENDING, PageRequest.of(0, 1)).getTotalElements();
    }

    public long countVisibleComments() {
        return postCommentRepository.countByStatus(CommentStatus.VISIBLE);
    }

    public List<PostSummaryResponse> listHotPosts(int size) {
        return communityPostRepository.findByStatus(
                PostStatus.PUBLISHED,
                PageRequest.of(0, size, Sort.by(Sort.Direction.DESC, "likeCount").and(Sort.by(Sort.Direction.DESC, "commentCount")))
            )
            .stream()
            .map(dtoMapper::toPostSummaryResponse)
            .toList();
    }

    public void assertPostOwnerOrAdmin(UserAccount user, CommunityPost post) {
        if (user.getRole().name().equals("ADMIN")) {
            return;
        }
        if (!post.getAuthor().getId().equals(user.getId())) {
            throw new ForbiddenException("Not allowed");
        }
    }

    private Sort resolveSort(String sort) {
        if (sort == null || sort.isBlank() || "latest".equalsIgnoreCase(sort)) {
            return Sort.by(Sort.Direction.DESC, "createdAt");
        }
        if ("hot".equalsIgnoreCase(sort)) {
            return Sort.by(Sort.Direction.DESC, "likeCount").and(Sort.by(Sort.Direction.DESC, "viewCount"));
        }
        if ("comments".equalsIgnoreCase(sort)) {
            return Sort.by(Sort.Direction.DESC, "commentCount");
        }
        return Sort.by(Sort.Direction.DESC, "createdAt");
    }

    private String sanitizeText(String value) {
        if (value == null) {
            return "";
        }
        return HtmlUtils.htmlEscape(value.trim());
    }

    private List<String> sanitizeTags(List<String> tags) {
        if (tags == null || tags.isEmpty()) {
            return Collections.emptyList();
        }
        return tags.stream()
            .filter(item -> item != null && !item.isBlank())
            .map(this::sanitizeText)
            .toList();
    }
}
