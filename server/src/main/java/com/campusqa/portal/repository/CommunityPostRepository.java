package com.campusqa.portal.repository;

import com.campusqa.portal.entity.CommunityPost;
import com.campusqa.portal.entity.PostStatus;
import com.campusqa.portal.entity.UserAccount;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CommunityPostRepository extends JpaRepository<CommunityPost, Long> {
    Page<CommunityPost> findByStatus(PostStatus status, Pageable pageable);

    Page<CommunityPost> findByStatusAndCategoryContainingIgnoreCase(PostStatus status, String category, Pageable pageable);

    Page<CommunityPost> findByStatusAndTitleContainingIgnoreCase(PostStatus status, String keyword, Pageable pageable);

    Page<CommunityPost> findByStatusAndCategoryContainingIgnoreCaseAndTitleContainingIgnoreCase(
        PostStatus status,
        String category,
        String keyword,
        Pageable pageable
    );

    List<CommunityPost> findByAuthorOrderByCreatedAtDesc(UserAccount author);
}
