# Narefree Electromechanical - PHP Website

This is a fully converted PHP version of the Narefree Electromechanical website with an integrated admin panel for managing contact messages.

## Features

- **Responsive Website**: All HTML pages converted to PHP with dynamic navigation
- **Contact Form**: Fully functional contact form that stores messages in MySQL database
- **Admin Panel**: Complete admin system with:
  - User registration and login
  - Secure password hashing
  - Dashboard to view all contact messages
  - Message deletion functionality
  - Session management

## System Requirements

- **XAMPP** (Apache, PHP 7.4+, MySQL)
- **PHP**: 7.4 or higher
- **MySQL**: 5.7 or higher
- **Apache**: 2.4+

## Installation Instructions

### Step 1: Extract Files

1. Extract the `narefree-website.zip` file to your XAMPP `htdocs` folder:
   ```
   C:\xampp\htdocs\narefree-website
   ```
   (On Linux/Mac: `/opt/lampp/htdocs/narefree-website`)

### Step 2: Start XAMPP

1. Open XAMPP Control Panel
2. Start **Apache** and **MySQL** services

### Step 3: Create Database

1. Open your browser and go to `http://localhost/phpmyadmin`
2. Click on **"New"** to create a new database
3. Enter database name: `narefree_website`
4. Click **Create**
5. Select the newly created database
6. Go to the **SQL** tab
7. Copy and paste the contents of `database.sql` file
8. Click **Go** to execute

**OR** simply access the website first time, and the database will be automatically created:

### Step 4: Access the Website

1. Open your browser
2. Navigate to: `http://localhost/narefree-website/`

### Step 5: Access Admin Panel

**First Time Setup:**
1. Go to: `http://localhost/narefree-website/admin/register.php`
2. Create an admin account with:
   - Username: (your choice)
   - Password: (your choice, minimum 6 characters)
3. Click **Create Account**

**Login:**
1. Go to: `http://localhost/narefree-website/admin/login.php`
2. Enter your credentials
3. Click **Login**

## File Structure

```
narefree-website/
├── index.php                 # Home page
├── about.php                 # About page
├── services.php              # Services page
├── projects.php              # Projects page
├── contact.php               # Contact form page
├── header.php                # Navigation header (included in all pages)
├── footer.php                # Footer (included in all pages)
├── db_connect.php            # Database connection and initialization
├── database.sql              # SQL schema and default data
├── css/
│   └── style.css             # Main stylesheet
├── js/
│   └── main.js               # JavaScript functionality
├── images/                   # All project images
└── admin/
    ├── login.php             # Admin login page
    ├── register.php          # Admin registration page
    ├── dashboard.php         # Admin dashboard (view messages)
    └── logout.php            # Admin logout
```

## Database Schema

### Users Table
- `id` (INT, Primary Key)
- `username` (VARCHAR 255, Unique)
- `password` (VARCHAR 255)
- `created_at` (TIMESTAMP)

### Messages Table
- `id` (INT, Primary Key)
- `name` (VARCHAR 255)
- `email` (VARCHAR 255)
- `phone` (VARCHAR 255)
- `service_of_interest` (VARCHAR 255)
- `message` (TEXT)
- `created_at` (TIMESTAMP)

## Default Admin Account

After first access, a default admin account is created:
- **Username**: admin
- **Password**: admin123

**Important**: Change this password immediately after first login!

## How to Use

### Public Website
- Navigate through all pages (Home, About, Services, Projects, Contact)
- Fill out the contact form to send messages
- Messages are automatically stored in the database

### Admin Panel
1. **Register**: Create a new admin account at `/admin/register.php`
2. **Login**: Access `/admin/login.php` with your credentials
3. **Dashboard**: View all contact messages with:
   - Sender name and contact information
   - Message content
   - Date and time received
   - Delete option for each message
4. **Logout**: Click logout to end your session

## Configuration

### Database Connection
Edit `db_connect.php` if you need to change:
- Database host (default: localhost)
- Database username (default: root)
- Database password (default: empty)
- Database name (default: narefree_website)

```php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "narefree_website";
```

## Security Notes

1. **Passwords**: All passwords are hashed using PHP's `password_hash()` function
2. **SQL Injection**: All database queries use prepared statements
3. **Session Management**: Sessions are used to maintain login state
4. **Input Validation**: All user inputs are validated and sanitized

## Troubleshooting

### Database Connection Error
- Ensure MySQL is running in XAMPP
- Check database credentials in `db_connect.php`
- Verify database `narefree_website` exists

### 404 Not Found Errors
- Ensure files are in the correct directory: `htdocs/narefree-website/`
- Check that Apache is running
- Verify file extensions are `.php`

### Images Not Loading
- Ensure the `images/` folder exists in the project root
- Check that image file paths use forward slashes: `images/filename.jpg`

### Login Issues
- Ensure you've registered an account first
- Check that cookies are enabled in your browser
- Clear browser cache and try again

## Support

For issues or questions, please contact: narefree8@gmail.com

## License

All rights reserved © Narefree Electromechanical
