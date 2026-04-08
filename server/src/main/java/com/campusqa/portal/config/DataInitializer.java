package com.campusqa.portal.config;

import com.campusqa.portal.entity.CommentStatus;
import com.campusqa.portal.entity.CommunityPost;
import com.campusqa.portal.entity.DemoVideo;
import com.campusqa.portal.entity.PostComment;
import com.campusqa.portal.entity.PostStatus;
import com.campusqa.portal.entity.SiteSetting;
import com.campusqa.portal.entity.UserAccount;
import com.campusqa.portal.entity.UserRole;
import com.campusqa.portal.entity.UserStatus;
import com.campusqa.portal.entity.VideoStatus;
import com.campusqa.portal.repository.CommunityPostRepository;
import com.campusqa.portal.repository.DemoVideoRepository;
import com.campusqa.portal.repository.PostCommentRepository;
import com.campusqa.portal.repository.SiteSettingRepository;
import com.campusqa.portal.repository.UserAccountRepository;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.security.SecureRandom;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);
    private static final String PASSWORD_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*";
    private static final SecureRandom RANDOM = new SecureRandom();

    @Bean
    CommandLineRunner seedData(
        UserAccountRepository userAccountRepository,
        DemoVideoRepository demoVideoRepository,
        CommunityPostRepository postRepository,
        PostCommentRepository commentRepository,
        SiteSettingRepository settingRepository,
        PasswordEncoder passwordEncoder,
        @Value("${app.seed.admin-username:admin}") String adminUsername,
        @Value("${app.seed.admin-email:admin@campusqa.dev}") String adminEmail,
        @Value("${app.seed.admin-password:}") String adminPassword,
        @Value("${app.seed.student-username:student}") String studentUsername,
        @Value("${app.seed.student-email:student@campusqa.dev}") String studentEmail,
        @Value("${app.seed.student-password:Student@1234}") String studentPassword
    ) {
        return args -> {
            if (userAccountRepository.count() == 0) {
                String resolvedAdminPassword = resolveAdminPassword(adminPassword);
                UserAccount admin = new UserAccount();
                admin.setUsername(adminUsername);
                admin.setEmail(adminEmail);
                admin.setNickname("站点管理员");
                admin.setPasswordHash(passwordEncoder.encode(resolvedAdminPassword));
                admin.setRole(UserRole.ADMIN);
                admin.setStatus(UserStatus.ACTIVE);
                userAccountRepository.save(admin);

                UserAccount user = new UserAccount();
                user.setUsername(studentUsername);
                user.setEmail(studentEmail);
                user.setNickname("校园同学");
                user.setPasswordHash(passwordEncoder.encode(studentPassword));
                user.setRole(UserRole.USER);
                user.setStatus(UserStatus.ACTIVE);
                userAccountRepository.save(user);
            }

            if (demoVideoRepository.count() == 0) {
                DemoVideo first = new DemoVideo();
                first.setTitle("小程序演示总览");
                first.setSubtitle("首页、社区、发布、详情流程");
                first.setDescription("用于首页推荐位展示的小程序总览视频。");
                first.setCoverUrl("https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop");
                first.setVideoUrl("https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4");
                first.setDemoType("流程演示");
                first.setStatus(VideoStatus.PUBLISHED);
                first.setFeatured(true);
                first.setSortOrder(1);

                DemoVideo second = new DemoVideo();
                second.setTitle("社区互动演示");
                second.setSubtitle("发帖、评论与运营管理流程");
                second.setDescription("演示社区互动和后台审核的协同流程。");
                second.setCoverUrl("https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200&auto=format&fit=crop");
                second.setVideoUrl("https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4");
                second.setDemoType("社区演示");
                second.setStatus(VideoStatus.PUBLISHED);
                second.setFeatured(false);
                second.setSortOrder(2);

                demoVideoRepository.saveAll(List.of(first, second));
            }

            if (settingRepository.count() == 0) {
                settingRepository.save(createSetting("home.hero.title", "校园交流与小程序演示平台"));
                settingRepository.save(createSetting("home.hero.subtitle", "展示 Campus QA 项目成果和社区互动能力"));
                settingRepository.save(createSetting("home.hero.primaryButton", "查看演示"));
                settingRepository.save(createSetting("home.hero.secondaryButton", "进入社区"));
                settingRepository.save(createSetting("footer.contact", "support@campus-qa.demo"));
                settingRepository.save(createSetting("about.title", "Campus QA 项目介绍"));
                settingRepository.save(createSetting("about.summary", "Campus QA 是面向校园场景的项目展示与互动平台，聚焦成果讲解、小程序演示和社区运营。"));
            }

            if (postRepository.count() == 0) {
                UserAccount author = userAccountRepository.findByUsername(studentUsername).orElseThrow();

                CommunityPost post = new CommunityPost();
                post.setAuthor(author);
                post.setTitle("图书馆周末自习时间怎么安排更高效？");
                post.setContent("我整理了一个两段式学习计划：上午刷题，下午总结，欢迎大家补充。");
                post.setCategory("学习交流");
                post.setTags(List.of("期末", "学习方法"));
                post.setStatus(PostStatus.PUBLISHED);
                post.setPinned(true);
                post.setFeatured(false);
                post.setViewCount(128);
                post.setLikeCount(36);
                post.setCommentCount(1);
                postRepository.save(post);

                PostComment comment = new PostComment();
                comment.setPost(post);
                comment.setAuthor(author);
                comment.setContent("我通常晚上加一小时复盘，效果不错。");
                comment.setStatus(CommentStatus.VISIBLE);
                comment.setLikeCount(4);
                commentRepository.save(comment);
            }
        };
    }

    private String resolveAdminPassword(String configuredPassword) {
        if (configuredPassword != null && !configuredPassword.isBlank()) {
            return configuredPassword;
        }
        String generated = generatePassword(16);
        log.warn("No seed admin password provided. Generated temporary admin password: {}", generated);
        log.warn("Set SEED_ADMIN_PASSWORD to avoid random bootstrap credentials.");
        writeGeneratedPassword(generated);
        return generated;
    }

    private String generatePassword(int length) {
        StringBuilder builder = new StringBuilder(length);
        for (int i = 0; i < length; i++) {
            builder.append(PASSWORD_CHARS.charAt(RANDOM.nextInt(PASSWORD_CHARS.length())));
        }
        return builder.toString();
    }

    private void writeGeneratedPassword(String password) {
        try {
            Path out = Path.of("generated-admin-password.txt");
            String content = "Generated at startup. Admin password: " + password + System.lineSeparator();
            Files.writeString(out, content, StandardCharsets.UTF_8);
        } catch (Exception ex) {
            log.warn("Failed to write generated admin password file: {}", ex.getMessage());
        }
    }

    private SiteSetting createSetting(String key, String value) {
        SiteSetting setting = new SiteSetting();
        setting.setSettingKey(key);
        setting.setSettingValue(value);
        return setting;
    }
}
