# VaultOfCodes — About Us & Career Portal

## Project Overview

This project is a modern and responsive website developed for VaultOfCodes. It contains two major sections:

1. About Us Page
2. Career Portal

The Career Portal allows users to browse available jobs and internships, search and filter opportunities, view complete opportunity details, and apply through application forms.

Career data is dynamically fetched from a Google Sheet using Google Apps Script.

---

## Features

### About Us Page

- Modern hero section
- Company introduction
- Mission and vision
- What we do
- Why choose us
- Company statistics
- Timeline
- Call-to-action section
- Responsive design
- Hover effects and animations

### Career Portal

- Job opportunities
- Internship opportunities
- All / Jobs / Internships tabs
- Search functionality
- Department filtering
- Work mode filtering
- Location filtering
- Opportunity details modal
- Apply Now functionality
- Loading state
- Error state
- Empty state
- Active / Closed opportunity handling
- Automatic expired-opportunity handling
- Featured opportunities
- Recently Added badge
- Responsive mobile design

---

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Google Sheets
- Google Apps Script
- Google Forms

---

## Google Sheets Integration

The Google Sheet acts as the data source for the Career Portal.

The data flow is:

Google Sheet
↓
Google Apps Script
↓
JSON API
↓
JavaScript
↓
Career Opportunity Cards

New opportunities can be added directly to the Google Sheet without modifying the frontend code.

---

## Google Sheet Fields

The Career Portal uses the following fields:

| Field | Description |
|---|---|
| Title | Job or internship title |
| Type | Job or Internship |
| Department | Department of the opportunity |
| Location | Opportunity location |
| WorkMode | Remote, Hybrid or On-site |
| Experience | Required experience |
| Duration | Internship duration or employment type |
| Skills | Required skills |
| Description | Opportunity description |
| Deadline | Application deadline |
| ApplyLink | Application form URL |
| Status | Active or Closed |
| Featured | Yes or No |
| PostedDate | Date opportunity was posted |

---

## Opportunity Status

Only opportunities with:

Status = Active

are displayed.

Opportunities marked:

Status = Closed

are automatically excluded from the main listing.

The website also checks the application deadline and automatically hides expired opportunities.

---

## Search and Filtering

Users can search opportunities using:

- Job title
- Department
- Skills
- Description

Users can also filter opportunities by:

- Job / Internship
- Department
- Work mode
- Location

---

## Application Process

Each opportunity contains an Apply Now button.

The application URL is retrieved from the Google Sheet using the ApplyLink field.

The application form is created using Google Forms.

---

## Project Structure

VaultOfCodes/
│
├── index.html
├── about.html
├── careers.html
│
├── css/
│   ├── style.css
│   ├── about.css
│   └── careers.css
│
├── js/
│   ├── script.js
│   ├── about.js
│   └── careers.js
│
└── README.md

---

## Running the Project

1. Download or clone the project.
2. Open the project in VS Code.
3. Open the HTML files using a local development server.
4. Make sure the Google Apps Script Web App is deployed.
5. Ensure the API URL is configured in careers.js.
6. Open careers.html in the browser.

---

## Responsive Design

The website has been designed to work across:

- Desktop
- Laptop
- Tablet
- Mobile devices

The layout, cards, filters, navigation and opportunity modal adapt to smaller screen sizes.

---

## Error Handling

The Career Portal handles:

- Loading state
- Network/API errors
- Empty results
- No active opportunities
- Invalid opportunity data
- Expired opportunities

If the Google Sheet cannot be reached, the user receives an appropriate error message instead of a blank page.

---

## Future Improvements

Possible future enhancements include:

- Pagination
- Job bookmarking
- Opportunity sharing
- Deadline countdown
- Individual SEO-friendly opportunity pages
- Admin dashboard
- Authentication
- Advanced analytics

---

## Conclusion

The VaultOfCodes About Us and Career Portal provides a modern, responsive and dynamic website experience.

The Career Portal is connected to Google Sheets, allowing the internal team to manage job and internship postings without modifying the frontend source code.