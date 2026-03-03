package com.example.backend.Entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "teacher")
public class Teacher {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @Column(nullable = false)
    private String fname;
    
    @Column(nullable = false)
    private String lname;

    @Column(nullable = false,unique = true)
    private String email;

    @Column(nullable = false)
    private String cname;

    @Column(nullable = false)
    private String uname;

    @Column(nullable = false)
    private String pass;

    public Teacher(String fname, String lname, String email, String cname, String uname, String pass) {
        this.fname = fname;
        this.lname = lname;
        this.email = email;
        this.cname = cname;
        this.uname = uname;
        this.pass = pass;
    }

    public Teacher(){ }
    
    public long getId() {
        return id;
    }
    public String getFname() {
        return fname;
    }

    public void setFname(String fname) {
        this.fname = fname;
    }

    public String getLname() {
        return lname;
    }

    public void setLname(String lname) {
        this.lname = lname;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getCname() {
        return cname;
    }

    public void setCname(String cname) {
        this.cname = cname;
    }

    public String getUname() {
        return uname;
    }

    public void setUname(String uname) {
        this.uname = uname;
    }

    public String getPass() {
        return pass;
    }

    public void setPass(String pass) {
        this.pass = pass;
    }
}
