/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

/**
 *
 * @author nurul
 */
public class Activity {
    private String name;
    private String date;
    private String time;
    private String venue;
    private String visibility;
    
    public Activity (String name, String date, String time, String venue, String visibility) {
        this.name = name;
        this.date = date;
        this.time = time;
        this.venue = venue;
        this.visibility = visibility;
    }
    
    // accesssors
    public String getName() { 
        return name; 
    }
    public String getDate() { 
        return date; 
    }    
    public String getTime() { 
        return time; 
    }    
    public String getVenue() { 
        return venue; 
    }    
    public String getVisibility() { 
        return visibility; 
    }
    
    // mutators
    public void setName(String name) { 
        this.name = name; 
    }    
    public void setDate(String date) { 
        this.date = date; 
    }    
    public void setTime(String time) { 
        this.time = time; 
    }    
    public void setVenue(String venue) { 
        this.venue = venue; 
    }    
    public void setVisibility(String visibility) { 
        this.visibility = visibility; 
    }
}
