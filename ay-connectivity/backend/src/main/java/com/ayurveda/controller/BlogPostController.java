package com.ayurveda.controller;

import com.ayurveda.entity.BlogPost;
import com.ayurveda.repository.BlogPostRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/blog-posts")
@CrossOrigin(origins = "*")
public class BlogPostController {

    @Autowired
    private BlogPostRepository blogPostRepository;

    @GetMapping
    public List<BlogPost> getAllBlogPosts() {
        return blogPostRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<BlogPost> getBlogPostById(@PathVariable String id) {
        return blogPostRepository.findById(id)
                .map(blogPost -> ResponseEntity.ok().body(blogPost))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public BlogPost createBlogPost(@RequestBody BlogPost blogPost) {
        blogPost.setId(UUID.randomUUID().toString());
        return blogPostRepository.save(blogPost);
    }

    @PutMapping("/{id}")
    public ResponseEntity<BlogPost> updateBlogPost(@PathVariable String id, @RequestBody BlogPost blogPostDetails) {
        return blogPostRepository.findById(id)
                .map(blogPost -> {
                    if (blogPostDetails.getTitle() != null) blogPost.setTitle(blogPostDetails.getTitle());
                    if (blogPostDetails.getContent() != null) blogPost.setContent(blogPostDetails.getContent());
                    if (blogPostDetails.getExcerpt() != null) blogPost.setExcerpt(blogPostDetails.getExcerpt());
                    if (blogPostDetails.getAuthor() != null) blogPost.setAuthor(blogPostDetails.getAuthor());
                    if (blogPostDetails.getStatus() != null) blogPost.setStatus(blogPostDetails.getStatus());
                    if (blogPostDetails.getFeaturedImage() != null) {
                        String imageUrl = blogPostDetails.getFeaturedImage().trim();
                        blogPost.setFeaturedImage(imageUrl.isEmpty() ? 
                            "../../public/lovable-uploads/ab676503-270b-4237-a5d2-b71825da3ad3.png" : imageUrl);
                    }
                    return ResponseEntity.ok(blogPostRepository.save(blogPost));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteBlogPost(@PathVariable String id) {
        return blogPostRepository.findById(id)
                .map(blogPost -> {
                    blogPostRepository.delete(blogPost);
                    return ResponseEntity.ok().build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}