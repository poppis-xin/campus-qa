package com.campusqa.portal.service;

import com.campusqa.portal.dto.VideoRequest;
import com.campusqa.portal.dto.VideoResponse;
import com.campusqa.portal.exception.BadRequestException;
import com.campusqa.portal.entity.DemoVideo;
import com.campusqa.portal.entity.VideoStatus;
import com.campusqa.portal.exception.NotFoundException;
import com.campusqa.portal.repository.DemoVideoRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class VideoService {

    private final DemoVideoRepository demoVideoRepository;
    private final DtoMapper dtoMapper;

    public VideoService(DemoVideoRepository demoVideoRepository, DtoMapper dtoMapper) {
        this.demoVideoRepository = demoVideoRepository;
        this.dtoMapper = dtoMapper;
    }

    public List<VideoResponse> listPublishedVideos() {
        return demoVideoRepository.findByStatusOrderBySortOrderAsc(VideoStatus.PUBLISHED)
            .stream()
            .map(dtoMapper::toVideoResponse)
            .toList();
    }

    public VideoResponse getFeaturedVideo() {
        DemoVideo featured = demoVideoRepository.findByFeaturedTrue()
            .orElseGet(() -> demoVideoRepository.findByStatusOrderBySortOrderAsc(VideoStatus.PUBLISHED)
                .stream()
                .findFirst()
                .orElseThrow(() -> new NotFoundException("No published videos found")));
        return dtoMapper.toVideoResponse(featured);
    }

    public List<VideoResponse> listAllVideos() {
        return demoVideoRepository.findAllByOrderBySortOrderAsc().stream()
            .map(dtoMapper::toVideoResponse)
            .toList();
    }

    @Transactional
    public VideoResponse createVideo(VideoRequest request) {
        DemoVideo video = new DemoVideo();
        applyVideoFields(video, request);
        demoVideoRepository.save(video);
        if (video.isFeatured()) {
            markAsFeatured(video.getId());
            video = demoVideoRepository.findById(video.getId()).orElseThrow();
        }
        return dtoMapper.toVideoResponse(video);
    }

    @Transactional
    public VideoResponse updateVideo(Long id, VideoRequest request) {
        DemoVideo video = demoVideoRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("Video not found"));
        applyVideoFields(video, request);
        demoVideoRepository.save(video);
        if (video.isFeatured()) {
            markAsFeatured(video.getId());
            video = demoVideoRepository.findById(video.getId()).orElseThrow();
        }
        return dtoMapper.toVideoResponse(video);
    }

    @Transactional
    public void deleteVideo(Long id) {
        if (!demoVideoRepository.existsById(id)) {
            throw new NotFoundException("Video not found");
        }
        demoVideoRepository.deleteById(id);
    }

    @Transactional
    public void markAsFeatured(Long id) {
        DemoVideo target = demoVideoRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("Video not found"));
        List<DemoVideo> videos = demoVideoRepository.findAllByOrderBySortOrderAsc();
        for (DemoVideo video : videos) {
            video.setFeatured(video.getId().equals(target.getId()));
        }
        demoVideoRepository.saveAll(videos);
    }

    private void applyVideoFields(DemoVideo video, VideoRequest request) {
        video.setTitle(request.title().trim());
        video.setSubtitle(request.subtitle().trim());
        video.setDescription(request.description().trim());
        video.setCoverUrl(request.coverUrl().trim());
        video.setVideoUrl(request.videoUrl().trim());
        video.setDemoType(request.demoType().trim());
        try {
            video.setStatus(VideoStatus.valueOf(request.status().trim().toUpperCase()));
        } catch (IllegalArgumentException ex) {
            throw new BadRequestException("Invalid video status");
        }
        video.setFeatured(Boolean.TRUE.equals(request.isFeatured()));
        video.setSortOrder(request.sortOrder());
    }
}
