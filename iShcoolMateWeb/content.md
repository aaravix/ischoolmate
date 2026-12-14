# Complete School Management System – Enhancement & Development Prompt

Act as a senior full-stack software architect and developer. I want you to transform my existing application into a complete, professional, scalable **School Management System (SMS)**.

First, analyze the existing project structure, framework, components, database schema, authentication system, routing, APIs, and UI design. Understand the existing implementation before making changes.

**IMPORTANT INSTRUCTIONS:**
- Do not unnecessarily rebuild the application from scratch.
- Reuse existing components, layouts, APIs, naming conventions, and architecture wherever possible.
- Update existing components instead of creating duplicate components.
- Maintain existing functionality unless an improvement is required.
- Implement real functionality, not just static UI or dummy buttons.
- Ensure frontend, backend, database, and API integrations work together.
- Make the application fully responsive for desktop, tablet, and mobile.
- Use proper validation, error handling, loading states, success messages, and confirmation dialogs.
- Implement secure Role-Based Access Control (RBAC).
- Before finishing, test all important workflows and fix errors.

---

# 1. User Registration & Authentication

## A. Student Registration / Admission

Update the existing Register component so only authorized Admin or authorized Staff can register students.

Create a complete student admission form with the following details:

**Student Information:**
- Student Admission Number (auto-generated and unique)
- Student ID (unique)
- First Name
- Middle Name
- Last Name
- Date of Birth
- Gender
- Blood Group
- Student Photo
- Class
- Section
- Academic Year
- Admission Date
- Previous School
- Address
- City
- State
- PIN Code
- Student Mobile Number (optional)
- Student Email Address (optional)

**Parent / Guardian Information:**
- Father's Name
- Father's Mobile Number (required)
- Father's Email Address (required)
- Mother's Name
- Mother's Mobile Number
- Mother's Email Address
- Guardian Name
- Guardian Relationship
- Guardian Mobile Number
- Guardian Email
- Parent/Guardian Address
- Emergency Contact Number

Parent mobile number and email must be mandatory. Student mobile number and email must remain optional.

Allow multiple parents/guardians where appropriate.

Create an option to upload student documents:
- Birth Certificate
- Previous School Transfer Certificate
- Aadhaar or other permitted identity document
- Previous Academic Records
- Passport Size Photograph
- Other Documents

Include:
- Form validation
- Duplicate student detection
- Duplicate parent contact detection where appropriate
- Admission confirmation
- Student profile generation
- Parent account creation or linking
- Student login credentials generation
- Admission status (Pending, Approved, Rejected, Active)

## B. Staff / Teacher Registration

Create a separate registration component for staff and teachers.

Fields:
- Employee ID (auto-generated)
- Full Name
- Profile Photo
- Date of Birth
- Gender
- Mobile Number
- Email Address
- Address
- Qualification
- Highest Education
- Specialization
- Experience
- Joining Date
- Department
- Designation
- Employment Type
- Assigned Role
- Salary Details (restricted to authorized users)
- Documents and Certificates

Assigned roles should follow the ordered hierarchy in Section 3:
- Super Admin, School Admin
- Principal, Vice Principal, Administrator
- Academic Supervisor, School Supervisor, Class In-charge, Teacher
- Accountant
- Guardian
- Student

An authorized Admin can assign or modify roles and permissions.

Teachers and staff must be able to log in using their registered credentials.

Only authorized Admin or authorized Staff should be allowed to register/admit students.

---

# 2. Authentication & Password Management

## A. Login

Create a common secure login system for:
- All roles listed in Section 3, with role-based access inherited from the hierarchy.

Implement role-based dashboard redirection after login.

## B. Forgot Password

Update the Forgot Password component.

Allow users to reset passwords using:
- Registered Email Address
- Registered Mobile Number

Implement secure OTP/email verification and time-limited reset tokens.

Do not reveal whether an account exists through error messages.

## C. Change Password

Create a Change Password component accessible after login.

All user roles listed in Section 3 must be able to change their password.

Fields:
- Current Password
- New Password
- Confirm New Password

Include password strength validation, secure password hashing, and session/token security.

Allow authorized Admins to initiate password resets for users without exposing existing passwords.

---

# 3. Role-Based Access Control & Hierarchy

Use the following ordered role hierarchy. Level 1 is the highest accountability, and each higher role inherits the application capabilities of roles below it; users with multiple roles receive the union of those capabilities.

1. **System Administration**
   - Super Admin
   - School Admin
2. **School Management**
   - Principal
   - Vice Principal
   - Administrator
3. **Academic Staff**
   - Academic Supervisor
   - School Supervisor
   - Class In-charge
   - Teacher
4. **Administrative & Support Staff**
   - Accountant
5. **Parents / Guardians**
   - Guardian
6. **Students**
   - Student

Super Admin has all available application access. School Admin and school-management roles can use management workflows; academic roles receive the capabilities of roles below them. Guardians remain limited to linked active children, and students remain limited to their own records. The account form supports assigning multiple roles, and assignable roles are limited to the signed-in user's authority. Legacy Admin, Supervisor, Staff, and Parent records are mapped respectively to School Admin, School Supervisor, Accountant, and Guardian when read.

The current app has no finance/accounting module, so Accountant accounts inherit only the lower-level features currently implemented; no fee-management capability is implied. Role checks in this Angular application are client-side only. Enforce every permission and record scope in a server-side API before production use.

---

# 4. Class, Section & Academic Management

Create a complete Class Management module.

Admin should be able to:

- Add Class
- Edit Class
- Delete Class (only if no dependent records prevent deletion)
- Add Sections
- Assign Academic Year
- Add Students to Class
- Transfer Students between Classes
- Promote Students to Next Class
- Manage Class Incharge
- Assign Teachers
- Assign Subjects to Teachers
- View Class Strength
- View Student Lists
- View Class Timetable

### Class Assignment Workflow

1. Admin creates a class.
2. Admin adds sections.
3. Admin assigns students to the respective class and section.
4. Admin assigns a Class Incharge.
5. Admin assigns teachers to that class.
6. Admin assigns subjects to each teacher.
7. Teachers can access only their assigned classes and subjects unless additional permissions are granted.

A teacher can:
- Teach multiple subjects in the same class.
- Teach the same subject in multiple classes.
- Be Class Incharge of multiple classes.
- Supervise multiple teachers.

Maintain separate relationships for class assignments, subject assignments, and responsibility assignments.

---

# 5. Attendance Management

Create an Attendance Management module.

Accessible to:
- Admin
- Authorized Supervisor
- Class Incharge
- Assigned Teachers

### Attendance Workflow

1. Teacher opens Attendance.
2. Selects Class.
3. Selects Section.
4. Selects Date.
5. System displays students in that class.
6. Teacher marks attendance.

Attendance statuses:
- Present
- Absent
- Late
- Half Day
- Leave

Features:
- Mark attendance individually.
- Mark all students present.
- Edit attendance with permission.
- Save attendance.
- Prevent unauthorized duplicate attendance.
- Maintain attendance history.
- Attendance percentage calculation.
- Monthly attendance reports.
- Daily attendance reports.
- Class-wise attendance.
- Student-wise attendance.
- Export attendance to PDF/Excel.

Notify parents about student absence or late arrival where notification settings permit.

---

# 6. Class Notes & Study Materials

Create a Class Notes module.

Teachers can:
- Select Class
- Select Section
- Select Subject
- Upload Notes
- Add PDF Documents
- Upload Images
- Add Study Materials
- Add Video Links
- Edit or Delete Their Own Notes

Students can view and download notes for their assigned classes and subjects.

Parents can view relevant learning materials where permitted.

---

# 7. Assignment & Homework Management

Create an Assignment module.

Teachers can:
- Create Assignments
- Select Class
- Select Section
- Select Subject
- Add Assignment Title
- Add Description
- Upload Attachments
- Set Assignment Date
- Set Submission Deadline
- Assign to Entire Class or Selected Students

Students can:
- View Assignments
- Download Attachments
- Submit Assignments
- Upload PDF/Documents/Images
- View Submission Status

Teachers can:
- View Submissions
- Evaluate Assignments
- Add Marks
- Add Feedback
- Mark as Submitted / Late / Missing / Evaluated

Parents can view their child's assignments and submission status.

---

# 8. Notification Management

Create a centralized Notification Management module.

Notifications should support:
- In-app notifications
- Email notifications
- SMS notifications (if an SMS provider is configured)
- Read/Unread status
- Notification history

### Admin Permissions

Admin can send notifications to:
- All Users
- Students
- Parents
- Teachers
- Staff
- Supervisors
- Class Incharges
- Specific Classes
- Specific Sections
- Selected Individuals

### Supervisor Permissions

Supervisor can notify:
- Class Incharges
- Teachers
- Students
- Parents

Supervisor cannot send notifications to Admin.

### Class Incharge Permissions

Class Incharge can notify:
- Assigned Teachers
- Students of assigned classes
- Parents of students in assigned classes

Class Incharge cannot notify:
- Admin
- Supervisors

### Teacher Permissions

Teachers can notify:
- All students of their assigned classes
- All parents of students in their assigned classes
- A particular student
- A particular parent
- Multiple selected students and parents

Teachers cannot send notifications outside their assigned classes unless authorized.

All notification permissions must be enforced server-side.

---

# 9. Student Management & Student Profile

Create a comprehensive Student Details page.

Display:
- Personal Information
- Admission Details
- Parent/Guardian Details
- Class and Section
- Academic Year
- Attendance History
- Attendance Percentage
- Assignments
- Marks and Results
- Fee Details
- Payment History
- Transport Details
- Books and Subjects
- Notes and Study Materials
- Leave Applications
- Notifications
- Uploaded Documents
- Promotion History

Provide edit functionality based on permissions.

Add a student search and filter system.

Search by:
- Student Name
- Student Mobile Number
- Student Email
- Student ID
- Admission Number
- Parent Name
- Parent Mobile Number
- Class
- Section

---

# 10. Teacher & Staff Management

Create a Teacher/Staff Details page.

Display:
- Personal Information
- Employee ID
- Qualification
- Experience
- Designation
- Department
- Assigned Roles
- Assigned Classes
- Assigned Subjects
- Class Incharge Responsibilities
- Supervisor Responsibilities
- Timetable
- Attendance
- Leave History
- Salary Information (restricted)
- Documents

Allow authorized Admins to:
- Edit Staff Information
- Assign Roles
- Assign Classes
- Assign Subjects
- Assign Supervisory Responsibilities
- Activate/Deactivate Accounts

---

# 11. Fees & Payment Management

Create a complete Fee Management module.

Admin can:
- Create Fee Categories
- Set Class-Wise Fees
- Set Student-Specific Fees
- Set Admission Fees
- Set Tuition Fees
- Set Transport Fees
- Set Examination Fees
- Set Other Charges
- Configure Discounts
- Configure Scholarships
- Configure Late Fees
- Set Payment Due Dates

Payment functionality:
- Online Payment Gateway Integration
- Cash Payment
- Bank Transfer
- UPI Payment
- Partial Payments
- Installment Payments
- Payment Receipts
- Transaction History
- Pending Payments
- Paid Fees
- Overdue Fees
- Refund Management

Parent and Student dashboards should display:
- Total Fees
- Paid Amount
- Pending Amount
- Due Date
- Payment History
- Downloadable Receipts

Use a configurable payment provider. Never store card details or sensitive payment credentials directly.

---

# 12. Transportation Management

Create a Transportation module.

Features:
- Add Vehicles
- Vehicle Registration Number
- Vehicle Type
- Seating Capacity
- Driver Details
- Driver Contact Number
- Route Management
- Pickup Points
- Drop Points
- Route Assignment
- Student Transport Assignment
- Transport Fee
- Vehicle Documents
- Driver Documents
- Transport Attendance (optional)

Admin can assign students to transport routes.

Parents can view their child's assigned vehicle, route, pickup point, and transport details.

---

# 13. Books, Subjects & Syllabus Management

Create the following modules:

### Book Management
- Add Books
- Book Name
- Author
- Publisher
- ISBN
- Class
- Subject
- Academic Year
- Book Cover
- Description

### Subject Management
- Add Subjects
- Assign Subjects to Classes
- Assign Teachers to Subjects
- Manage Optional Subjects
- Manage Compulsory Subjects

### Syllabus Management

Syllabus must be mapped to:
- Academic Year
- Class
- Subject
- Chapters
- Topics
- Units

Teachers can upload syllabus documents and update topic completion status.

Students and parents can view the syllabus relevant to their class.

---

# 14. Leave Management

Create a Leave Management module.

Users can apply for leave based on their role.

Student:
- Apply for Leave
- Select Start Date
- Select End Date
- Reason
- Upload Supporting Documents

Parent:
- Apply for leave on behalf of their child.

Teacher/Staff:
- Apply for Leave
- View Leave History

Approval workflow:
- Student Leave: Class Incharge / Authorized Staff / Admin
- Teacher Leave: Supervisor / Admin
- Staff Leave: Authorized Supervisor / Admin

Admin has complete control over leave approvals.

Include:
- Pending Applications
- Approved Leaves
- Rejected Leaves
- Leave History
- Leave Balance (where applicable)

---

# 15. Timetable Management

Create a Timetable module for:

- Students
- Teachers
- Staff

Admin can:
- Create Timetables
- Assign Class
- Assign Section
- Assign Subject
- Assign Teacher
- Set Days
- Set Periods
- Configure Start and End Times
- Add Breaks
- Manage Substitutions

Prevent:
- A teacher being assigned to two classes at the same time.
- A class having two subjects in the same period.
- Timetable conflicts.

Teacher dashboard should display their personal timetable.

Student dashboard should display their class timetable.

---

# 16. Events, Holidays, PTM & Meetings

Create an Event Management module.

Event categories:
- School Events
- Annual Functions
- Sports Events
- Cultural Programs
- Holidays
- Examination Dates
- Parent-Teacher Meetings (PTM)
- Internal Staff Meetings
- Teacher Meetings
- Supervisor Meetings
- Training Programs

Features:
- Event Title
- Description
- Date
- Start Time
- End Time
- Venue
- Participants
- Attachments
- Organizer
- Notification

Admin can create and manage all events.

Authorized Supervisors and Staff can manage events according to permissions.

Students and parents can view relevant school events, holidays, examinations, and PTM schedules.

---

# 17. Examination & Results Management

Add a complete Examination Management module.

Features:
- Create Examination
- Assign Class
- Assign Subjects
- Examination Schedule
- Exam Type
- Maximum Marks
- Passing Marks
- Enter Student Marks
- Grade Calculation
- Result Generation
- Report Cards
- Downloadable Mark Sheets
- Student Performance Reports
- Class-Wise Results
- Subject-Wise Results
- Academic Progress

Only authorized teachers and staff can enter or modify marks.

Admin can control result publishing.

Parents and students can view published results.

---

# 18. Dashboards

Create separate dashboards according to user roles.

### Admin Dashboard
- Total Students
- Total Teachers
- Total Staff
- Total Parents
- Total Classes
- Total Admissions
- Today's Attendance
- Pending Fees
- Fee Collection
- Pending Leave Applications
- Upcoming Events
- Notifications
- Reports and Analytics

### Supervisor Dashboard
- Assigned Teachers
- Assigned Classes
- Teacher Attendance
- Class Performance
- Pending Tasks
- Notifications
- Leave Requests

### Class Incharge Dashboard
- Assigned Classes
- Student List
- Student Attendance
- Class Timetable
- Assignments
- Notes
- Student Performance
- Parent Notifications

### Teacher Dashboard
- Assigned Classes
- Assigned Subjects
- Daily Timetable
- Attendance
- Assignments
- Notes
- Student List
- Leave
- Notifications

### Student Dashboard
- Profile
- Timetable
- Attendance
- Homework
- Assignments
- Notes
- Syllabus
- Examination Results
- Fee Details
- Leave Applications
- Transport Details
- Notifications
- Events and Holidays

### Parent Dashboard
- Linked Children
- Student Details
- Attendance
- Assignments
- Results
- Fee Details
- Payment History
- Transport Details
- Leave Applications
- Notifications
- PTM Schedule
- Events and Holidays

### Staff Dashboard
- Profile
- Assigned Responsibilities
- Timetable (where applicable)
- Attendance
- Leave
- Notifications
- Assigned Tasks

---

# 19. Global Search, Filters & Reports

Create a common search and filtering system.

Admin should be able to search:
- Students
- Parents
- Teachers
- Staff
- Supervisors
- Classes
- Subjects
- Payments
- Admissions

Provide filters:
- Name
- Mobile Number
- Email Address
- Student ID
- Employee ID
- Admission Number
- Class
- Section
- Subject
- Academic Year
- Status

Add pagination, sorting, and optimized database queries.

Reports should include:
- Student Reports
- Admission Reports
- Attendance Reports
- Teacher Reports
- Fee Collection Reports
- Pending Payment Reports
- Examination Reports
- Leave Reports
- Transport Reports

Allow PDF and Excel export.

---

# 20. Additional Important School Management Features

Also implement the following modules if not already available:

1. Academic Year Management
2. Student Promotion and Transfer Certificate Management
3. Bonafide Certificate Generation
4. ID Card Generation for Students and Staff
5. School Circulars and Announcements
6. Library Management and Book Issue/Return
7. Inventory and Asset Management
8. Staff Attendance and Check-in/Check-out
9. Salary and Payroll Management
10. School Calendar
11. Visitor Management
12. Discipline and Student Behaviour Records
13. Student Health and Emergency Contact Records (restricted access)
14. Document Management
15. Backup and Data Recovery
16. Audit Logs and Activity History
17. School Profile and Settings
18. Academic Grading Configuration
19. Class and Section Capacity Management
20. Bulk Student Import through Excel
21. Bulk Student and Staff Export
22. Admission Enquiry Management
23. Parent-Teacher Communication
24. Substitution Teacher Management
25. Fee Reminders and Attendance Alerts

---

# 21. Database Design & Relationships

Review and update the existing database schema.

Create or modify entities/tables for:

- Users
- Roles
- Permissions
- UserRoles
- RolePermissions
- Students
- Parents
- StudentParents
- Staff
- Teachers
- Classes
- Sections
- AcademicYears
- ClassEnrollments
- ClassIncharges
- Supervisors
- TeacherSupervisors
- Subjects
- ClassSubjects
- TeacherSubjects
- Attendance
- Assignments
- AssignmentSubmissions
- ClassNotes
- Notifications
- NotificationRecipients
- Fees
- FeeCategories
- Payments
- PaymentTransactions
- TransportVehicles
- TransportRoutes
- StudentTransport
- Books
- Syllabus
- LeaveApplications
- Timetables
- Examinations
- ExaminationResults
- Events
- Documents
- AuditLogs

Maintain appropriate:
- Primary Keys
- Foreign Keys
- Unique Constraints
- Indexes
- Relationships
- Data Validation
- Soft Delete where appropriate

Ensure a parent can have multiple children and a student can have multiple linked guardians.

Ensure teachers can have multiple subjects, multiple classes, multiple supervisors where permitted, and multiple responsibilities.

Use database transactions for important workflows such as student admission, payment processing, and class promotion.

---

# 22. Security & Access Control

Security is a priority.

Implement:
- Secure Authentication
- Password Hashing
- Role-Based Access Control
- Permission-Based Access Control
- Backend Authorization
- Input Validation
- SQL Injection Protection
- XSS Protection
- CSRF Protection where applicable
- Secure File Uploads
- Rate Limiting
- Session Management
- Token Expiration
- Audit Logs

Users should only access data they are authorized to see.

Examples:
- Students can only access their own records.
- Parents can only access their linked children's records.
- Teachers can only access their assigned classes and subjects.
- Class Incharges can access their assigned classes.
- Supervisors can access their assigned staff and teachers.
- Staff can perform only the tasks permitted by their assigned roles.
- Admin has complete access.

Do not rely on frontend visibility restrictions for security.

---

# 23. UI/UX Requirements

Maintain a clean, modern, professional school management dashboard.

Use:
- Responsive layouts
- Sidebar navigation
- Role-specific menus
- Dashboard cards
- Tables with sorting and pagination
- Search and filters
- Form validation
- Confirmation dialogs
- Toast notifications
- Loading indicators
- Empty states
- Error states

Maintain consistent colors, typography, spacing, icons, and component design across all pages.

Avoid unnecessary complexity and make the system easy for non-technical school staff to use.

---

# 24. Implementation Instructions & Development Workflow

Follow this development sequence:

**Phase 1 – Existing Project Analysis**
- Analyze the complete project.
- Identify existing components and functionality.
- Review database structure.
- Identify missing features.
- Check authentication and authorization.
- Prepare an implementation plan.

**Phase 2 – Authentication & User Management**
- Registration
- Login
- Forgot Password
- Change Password
- User Profiles
- Role and Permission Management

**Phase 3 – Academic Management**
- Classes
- Sections
- Academic Years
- Student Admissions
- Parent Management
- Teacher Management
- Class Incharge
- Supervisor
- Subject Assignments

**Phase 4 – Daily Academic Operations**
- Attendance
- Timetable
- Notes
- Assignments
- Syllabus
- Books
- Notifications

**Phase 5 – Administration**
- Fees and Payments
- Transportation
- Leave Management
- Events
- PTM
- Examinations
- Results

**Phase 6 – Reports & Additional Features**
- Dashboards
- Search
- Filters
- Reports
- Exports
- Library
- Payroll
- Audit Logs

**Phase 7 – Testing & Finalization**
- Test every role.
- Test every permission.
- Test every form.
- Test all CRUD operations.
- Test database relationships.
- Test authentication and password reset.
- Test notification restrictions.
- Test mobile responsiveness.
- Fix all errors and broken functionality.

---

# 25. Final Important Instructions

Do not just generate a development plan or explain what needs to be done.

Actually inspect the existing codebase and implement the changes.

Before modifying files:
1. Understand the existing architecture.
2. Identify reusable components.
3. Identify database changes.
4. Identify dependencies and API requirements.

While implementing:
1. Keep the code modular and maintainable.
2. Avoid duplicate components and APIs.
3. Follow existing project conventions.
4. Maintain backward compatibility wherever possible.
5. Add database migrations where necessary.
6. Use real backend functionality.
7. Ensure all role permissions work correctly.

If any feature requires an external service, such as SMS, email, payment gateway, or cloud storage, create a proper integration layer and configuration using environment variables. Do not hardcode secret keys.

If any requirement is unclear, make a sensible architectural decision and document it.

**Final Goal:**

Build a complete, secure, scalable, multi-role School Management System using the six ordered role categories in Section 3. Higher roles inherit capabilities from lower roles, with Guardian access scoped to linked children and Student access scoped to the signed-in student.

The final application must be fully functional, database-connected, permission-controlled, responsive, and production-ready.

---

# Local Access Credentials

Sign in using the listed email and shared password, or request a one-time code using the listed mobile number. School Supervisor and Class In-charge responsibilities are assigned alongside Teacher roles where applicable.

| Account | Role(s) | Email | Mobile |
|---|---|---|---|
| Sanjit Kushwaha | Super Admin, School Admin, Principal | `sanjit.kushwaha@ischoolmate.test` | `9000000001` |
| Manish Kushwaha | School Supervisor, Teacher | `manish.kushwaha@ischoolmate.test` | `9000000002` |
| Manju Kumari | Class In-charge, Teacher | `manju.kumari@ischoolmate.test` | `9000000003` |
| Aarav Kushwaha | Student | `aarav.kushwaha@ischoolmate.test` | `9000000005` |
| Aayan Kushwaha | Student | `aayan.kushwaha@ischoolmate.test` | `9000000006` |
| Ayansh Kushwaha | Student | `ayansh.kushwaha@ischoolmate.test` | `9000000007` |
| Vishal Kushwaha | Student | `vishal.kushwaha@ischoolmate.test` | `9000000008` |
| Navya Kushwaha | Student | `navya.kushwaha@ischoolmate.test` | `9000000009` |
| Kushwaha Family | Guardian (linked to all five active students) | `parent@ischoolmate.test` | `9000000010` |

- Password for every account: `School@123`
- Local mobile sign-in OTP: `123456`
- Divyanshi Mourya and Sweta Mourya are pending admissions and do not have sign-in accounts until approved.
- Other roles in the hierarchy can be assigned when authorized staff create accounts from the dashboard registration page; no invented staff identities are pre-seeded.

The `.test` email domain and listed mobile numbers are reserved local identifiers. This Angular project has no authentication server or database: the accounts and school records are seeded in the client, while sign-in sessions, password changes, leave requests, notifications, and admission decisions are stored in the browser's local storage. The local OTP is accepted by the frontend only; no SMS is sent. Do not deploy these credentials or treat browser-side access checks as production security; connect a server-side authentication and school-data API before using real student information.

---
