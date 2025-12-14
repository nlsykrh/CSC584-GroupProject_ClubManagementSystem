/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

/**
 *
 * @author nurul
 */
public class Announcement {
    private String title;
    private String content;
    private String googleFormLink;
    
    public Announcement(String title, String content, String googleFormLink) {
        this.title = title;
        this.content = content;
        this.googleFormLink = googleFormLink;
    }
    
    // accessors
    public String getTitle() { 
        return title; 
    }
    public String getContent() { 
        return content; 
    }
    public String getGoogleFormLink() { 
        return googleFormLink; 
    }
    
    // mutators
    public void setTitle(String title) { 
        this.title = title; 
    }
    public void setContent(String content) { 
        this.content = content; 
    }
    public void setGoogleFormLink(String googleFormLink) { 
        this.googleFormLink = googleFormLink; 
    }
}
