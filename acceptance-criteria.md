# Acceptance Criteria
About: NBSC IGP Online Checker is a front-end web application prototype designed to allow NBSC students to remotely check the availability, sizes, and prices of school merchandise before visiting the physical Income Generation Project (IGP) office

Problem:
Students must physically visit the IGP office just to ask about the availability of items like uniforms, jackets, NSTP polo shirts, bull cups, slings, and logos. 

When many students visit at the same time to check stock, the physical office becomes crowded and uncomfortable 
Students waste time traveling to the office only to discover that the specific item or size they need is out of stock.

Solution:
Provide a responsive digital catalog accessible on phones, tablets, or computers where logged-in students can search and filter items by category, size, and availability.

Display clear product details—including pictures, prices, sizes, and "Available" or "Out of Stock" statuses—so students know what is in stock before visiting requests.

Include a validated Inquiry/Order Form so students can submit item requests online, reducing unnecessary office visits and saving time. 


### Feature: Student LoginUser
- US1:As an NBSC student, I want to log in using my Student ID and password so that I can securely access the IGP online platform. 

- AC1.1: Given I am on the Login Page, When I enter a valid Student ID and password and click login, Then I am granted access and redirected to the Home Page.
- AC1.2: Given I am on the Login Page, When I enter an incorrect Student ID or password, Then an error message is displayed and login is denied.

- AC3: Given I am on the Login Page, When I leave the Student ID or password field blank and click login, Then the system prompts me to fill in the missing fields.


### Feature:Product Catalog, Search & Filtering 
- US2: As a Student, I want to browse, search, and filter IGP merchandise by category, size, and availability so that I can check if the item I need is in stock before visiting the IGP office. 

- AC2.1: A Student viewing the product list page must be able to see all IGP items (such as school uniforms, PE uniforms, NBSC jackets, NSTP polo shirts, bull cups, slings, and NBSC logos) along with their "Available" or "Out of Stock" status. 

- AC2.2: A Student must be able to use the search bar or apply filters for category, size, and availability to display only matching items. 

- AC3: A Student must be able to click on any item in the list to view its picture, price, size, and stock status.  


### Feature:Order Request Form 

- US3: As a Student, I want to submit an online request form for an IGP item with form validation so that I can communicate my needs without making an unnecessary trip to a crowded office. 

- AC3.1:  Given I am on the Order Request Form, When I enter my Full Name, Student ID, contact information, request type, item name, preferred size, quantity, and message, Then the form accepts all my input details.

- AC3.2: Given I leave any required field blank or enter invalid data, When I click submit, Then form validation blocks the submission and alerts me to complete or fix the required fields.

- AC3: Given I have filled in all required fields accurately, When I click submit, Then my order request is successfully sent.



