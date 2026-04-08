package com.campusqa.portal.repository;

import com.campusqa.portal.entity.DemoVideo;
import com.campusqa.portal.entity.VideoStatus;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DemoVideoRepository extends JpaRepository<DemoVideo, Long> {
    List<DemoVideo> findByStatusOrderBySortOrderAsc(VideoStatus status);

    List<DemoVideo> findAllByOrderBySortOrderAsc();

    Optional<DemoVideo> findByFeaturedTrue();
}
