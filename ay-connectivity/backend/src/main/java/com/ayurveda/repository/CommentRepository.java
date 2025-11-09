package com.ayurveda.repository;

import com.ayurveda.entity.Comment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CommentRepository extends JpaRepository<Comment, String> {
    List<Comment> findByBlogPostIdAndStatus(String blogPostId, String status);
    List<Comment> findByBlogPostId(String blogPostId);
    List<Comment> findByStatus(String status);
}