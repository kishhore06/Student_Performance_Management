package com.example.backend.Entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "student")
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @Column(nullable=false,unique=true)
    private long reg;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String email;
    
    @Column(nullable = false)
    private String pass;

    @Column(nullable = false)
    private long tmark;

    @Column(nullable = false)
    private long emark;

    @Column(nullable = false)
    private long mmark;

    @Column(nullable = false)
    private long smark;

    @Column(nullable = false)
    private long cmark;

    public Student(){}

    public Student(long reg, String name, String email, String pass, long tmark, long emark, long mmark, long smark,
            long cmark) {
        this.reg = reg;
        this.name = name;
        this.email = email;
        this.pass = pass;
        this.tmark = tmark;
        this.emark = emark;
        this.mmark = mmark;
        this.smark = smark;
        this.cmark = cmark;
    }

    public long getID(){
        return id;
    }
    public long getReg() {
        return reg;
    }

    public void setReg(long reg) {
        this.reg = reg;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPass() {
        return pass;
    }

    public void setPass(String pass) {
        this.pass = pass;
    }

    public long getTmark() {
        return tmark;
    }

    public void setTmark(long tmark) {
        this.tmark = tmark;
    }

    public long getEmark() {
        return emark;
    }

    public void setEmark(long emark) {
        this.emark = emark;
    }

    public long getMmark() {
        return mmark;
    }

    public void setMmark(long mmark) {
        this.mmark = mmark;
    }

    public long getSmark() {
        return smark;
    }

    public void setSmark(long smark) {
        this.smark = smark;
    }

    public long getCmark() {
        return cmark;
    }

    public void setCmark(long cmark) {
        this.cmark = cmark;
    }

   
}
