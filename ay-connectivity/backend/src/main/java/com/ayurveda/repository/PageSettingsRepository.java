package com.ayurveda.repository;

import com.ayurveda.entity.PageSettings;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PageSettingsRepository extends JpaRepository<PageSettings, String> {
}