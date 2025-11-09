package com.ayurveda.service;

import com.ayurveda.entity.Product;
import com.ayurveda.entity.BlogPost;
import com.ayurveda.entity.PageSettings;
import com.ayurveda.repository.ProductRepository;
import com.ayurveda.repository.BlogPostRepository;
import com.ayurveda.repository.PageSettingsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class DataInitializationService implements CommandLineRunner {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private BlogPostRepository blogPostRepository;

    @Autowired
    private PageSettingsRepository pageSettingsRepository;

    @Override
    public void run(String... args) throws Exception {
        initializeProducts();
        initializeBlogPosts();
        initializePageSettings();
    }

    private void initializeProducts() {
        if (productRepository.count() == 0) {
            productRepository.save(new Product(UUID.randomUUID().toString(), "Ashwagandha Capsules", "Natural stress relief and energy booster", "supplements", 29.99, 50, "../../public/lovable-uploads/ab676503-270b-4237-a5d2-b71825da3ad3.png"));
            productRepository.save(new Product(UUID.randomUUID().toString(), "Turmeric Powder", "Pure organic turmeric for inflammation relief", "herbs", 15.99, 30, "../../public/lovable-uploads/ab676503-270b-4237-a5d2-b71825da3ad3.png"));
            productRepository.save(new Product(UUID.randomUUID().toString(), "Ayurvedic Massage Oil", "Relaxing herbal oil blend for therapeutic massage", "oils", 24.99, 25, "../../public/lovable-uploads/ab676503-270b-4237-a5d2-b71825da3ad3.png"));
            productRepository.save(new Product(UUID.randomUUID().toString(), "Brahmi Tea", "Memory enhancing herbal tea blend", "teas", 18.99, 40, "../../public/lovable-uploads/ab676503-270b-4237-a5d2-b71825da3ad3.png"));
            productRepository.save(new Product(UUID.randomUUID().toString(), "Triphala Tablets", "Digestive health and detox support", "supplements", 22.99, 35, "../../public/lovable-uploads/ab676503-270b-4237-a5d2-b71825da3ad3.png"));
            productRepository.save(new Product(UUID.randomUUID().toString(), "Neem Oil", "Pure neem oil for skin and hair care", "oils", 19.99, 20, "../../public/lovable-uploads/ab676503-270b-4237-a5d2-b71825da3ad3.png"));
        }
    }

    private void initializeBlogPosts() {
        if (blogPostRepository.count() == 0) {
            blogPostRepository.save(new BlogPost(UUID.randomUUID().toString(), "Understanding Ayurvedic Doshas", "Learn about the three fundamental energies that govern our physical and mental processes", "Ayurveda recognizes three doshas - Vata, Pitta, and Kapha - as the fundamental energies that govern all physical and mental processes...", "wellness", "published", LocalDateTime.now().minusDays(5), "../../public/lovable-uploads/ab676503-270b-4237-a5d2-b71825da3ad3.png"));
            blogPostRepository.save(new BlogPost(UUID.randomUUID().toString(), "Benefits of Turmeric in Daily Life", "Discover the amazing health benefits of incorporating turmeric into your daily routine", "Turmeric, known as the golden spice, has been used in Ayurvedic medicine for thousands of years...", "herbs", "published", LocalDateTime.now().minusDays(3), "../../public/lovable-uploads/ab676503-270b-4237-a5d2-b71825da3ad3.png"));
            blogPostRepository.save(new BlogPost(UUID.randomUUID().toString(), "Ayurvedic Diet for Better Digestion", "Learn how to eat according to Ayurvedic principles for optimal digestive health", "According to Ayurveda, proper digestion is the cornerstone of good health...", "nutrition", "published", LocalDateTime.now().minusDays(7), "../../public/lovable-uploads/ab676503-270b-4237-a5d2-b71825da3ad3.png"));
            blogPostRepository.save(new BlogPost(UUID.randomUUID().toString(), "Meditation and Mindfulness in Ayurveda", "Explore the role of meditation and mindfulness practices in Ayurvedic healing", "Meditation has been an integral part of Ayurvedic practice for centuries...", "wellness", "published", LocalDateTime.now().minusDays(10), "../../public/lovable-uploads/ab676503-270b-4237-a5d2-b71825da3ad3.png"));
            blogPostRepository.save(new BlogPost(UUID.randomUUID().toString(), "Seasonal Ayurvedic Practices", "Adapt your lifestyle according to seasonal changes with Ayurvedic wisdom", "Ayurveda teaches us to live in harmony with nature's rhythms...", "lifestyle", "published", LocalDateTime.now().minusDays(2), "../../public/lovable-uploads/ab676503-270b-4237-a5d2-b71825da3ad3.png"));
            blogPostRepository.save(new BlogPost(UUID.randomUUID().toString(), "Herbal Remedies for Common Ailments", "Natural Ayurvedic solutions for everyday health concerns", "Ayurveda offers gentle yet effective herbal remedies for common health issues...", "herbs", "published", LocalDateTime.now().minusDays(1), "../../public/lovable-uploads/ab676503-270b-4237-a5d2-b71825da3ad3.png"));
        }
    }

    private void initializePageSettings() {
        if (pageSettingsRepository.count() == 0) {
            pageSettingsRepository.save(new PageSettings("products", true, "Our Products", "Authentic Ayurvedic products for your wellness journey"));
            pageSettingsRepository.save(new PageSettings("blog", true, "Blog", "Ayurveda insights and wellness tips"));
            pageSettingsRepository.save(new PageSettings("services", true, "Our Services", "Traditional Ayurvedic treatments and consultations"));
        }
    }
}