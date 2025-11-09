package com.ayurveda.controller;

import com.ayurveda.entity.Comment;
import com.ayurveda.repository.CommentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/comments")
@CrossOrigin(origins = "*")
public class CommentController {

    @Autowired
    private CommentRepository commentRepository;

    @GetMapping("/blog/{blogPostId}")
    public List<Comment> getApprovedCommentsByBlogPost(@PathVariable String blogPostId) {
        return commentRepository.findByBlogPostIdAndStatus(blogPostId, "approved");
    }

    @GetMapping("/admin/blog/{blogPostId}")
    public List<Comment> getAllCommentsByBlogPost(@PathVariable String blogPostId) {
        return commentRepository.findByBlogPostId(blogPostId);
    }

    @GetMapping("/admin/pending")
    public List<Comment> getPendingComments() {
        return commentRepository.findByStatus("pending");
    }

    @GetMapping("/admin/all")
    public List<Comment> getAllComments() {
        return commentRepository.findAll();
    }

    @PostMapping
    public Comment createComment(@RequestBody Comment comment) {
        comment.setId(UUID.randomUUID().toString());
        comment.setStatus("pending");
        return commentRepository.save(comment);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Comment> updateComment(@PathVariable String id, @RequestBody Comment commentDetails) {
        return commentRepository.findById(id)
                .map(comment -> {
                    if (commentDetails.getStatus() != null) {
                        comment.setStatus(commentDetails.getStatus());
                    }
                    if (commentDetails.getContent() != null) {
                        comment.setContent(commentDetails.getContent());
                    }
                    if (commentDetails.getAuthorName() != null) {
                        comment.setAuthorName(commentDetails.getAuthorName());
                    }
                    if (commentDetails.getAuthorEmail() != null) {
                        comment.setAuthorEmail(commentDetails.getAuthorEmail());
                    }
                    return ResponseEntity.ok(commentRepository.save(comment));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteComment(@PathVariable String id) {
        return commentRepository.findById(id)
                .map(comment -> {
                    commentRepository.delete(comment);
                    return ResponseEntity.ok().build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}