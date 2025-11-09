package com.ayurveda.entity;

import javax.persistence.*;

@Entity
@Table(name = "page_settings")
public class PageSettings {
    @Id
    private String pageName;
    
    @Column(nullable = false)
    private Boolean enabled = true;
    
    private String title;
    private String description;

    public PageSettings() {}

    public PageSettings(String pageName, Boolean enabled, String title, String description) {
        this.pageName = pageName;
        this.enabled = enabled;
        this.title = title;
        this.description = description;
    }

    public String getPageName() { return pageName; }
    public void setPageName(String pageName) { this.pageName = pageName; }

    public Boolean getEnabled() { return enabled; }
    public void setEnabled(Boolean enabled) { this.enabled = enabled; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}