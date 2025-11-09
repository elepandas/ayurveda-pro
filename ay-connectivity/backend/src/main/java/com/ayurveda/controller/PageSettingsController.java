package com.ayurveda.controller;

import com.ayurveda.entity.PageSettings;
import com.ayurveda.repository.PageSettingsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/page-settings")
@CrossOrigin(origins = "*")
public class PageSettingsController {

    @Autowired
    private PageSettingsRepository pageSettingsRepository;

    @GetMapping
    public List<PageSettings> getAllPageSettings() {
        return pageSettingsRepository.findAll();
    }

    @GetMapping("/{pageName}")
    public ResponseEntity<PageSettings> getPageSettings(@PathVariable String pageName) {
        return pageSettingsRepository.findById(pageName)
                .map(settings -> ResponseEntity.ok().body(settings))
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{pageName}")
    public ResponseEntity<PageSettings> updatePageSettings(@PathVariable String pageName, @RequestBody PageSettings settingsDetails) {
        return pageSettingsRepository.findById(pageName)
                .map(settings -> {
                    settings.setEnabled(settingsDetails.getEnabled());
                    settings.setTitle(settingsDetails.getTitle());
                    settings.setDescription(settingsDetails.getDescription());
                    return ResponseEntity.ok(pageSettingsRepository.save(settings));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}