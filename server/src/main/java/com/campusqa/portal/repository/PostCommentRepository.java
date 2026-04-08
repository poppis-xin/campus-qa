package com.campusqa.portal.repository;

import com.campusqa.portal.entity.CommentStatus;
import com.campusqa.portal.entity.PostComment;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PostCommentRepository extends JpaRepository<PostComment, Long> {
    List<PostComment> findByPostIdAndStatusOrderByCreatedAtAsc(Long postId, CommentStatus status);

    List<PostComment> findByStatusOrderByCreatedAtDesc(CommentStatus status);

    List<PostComment> findAllByOrderByCreatedAtDesc();

    long countByStatus(CommentStatus status);
}
