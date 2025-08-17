# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Laravel-based web application that includes a feedback/commenting widget system. The project appears to be related to ProjectHuddle or SureFeedback, providing website commenting and feedback functionality through embeddable widgets.

## Technology Stack

- **Backend**: Laravel 12.x with PHP 8.2+
- **Frontend**: Vue.js with Vite build system
- **CSS**: TailwindCSS with custom prefix "ph-"
- **Build Tools**: Laravel Mix (webpack), Vite
- **Testing**: PHPUnit for PHP tests
- **Database**: SQLite (default), supports other databases via Laravel's Eloquent ORM

## Development Commands

### Laravel (PHP) Commands
```bash
# Start development server with all services (recommended)
composer dev
# This runs: server, queue worker, logs (pail), and Vite concurrently

# Individual commands:
php artisan serve                    # Start Laravel development server
php artisan queue:listen --tries=1  # Start queue worker
php artisan pail --timeout=0        # View application logs
php artisan test                     # Run PHP tests
php artisan config:clear             # Clear configuration cache
```

### Frontend Build Commands
```bash
npm run dev      # Start Vite development server with HMR
npm run build    # Build assets for production
```

### Testing
```bash
composer test           # Run PHP tests (clears config, then runs phpunit)
php artisan test        # Direct test command
vendor/bin/phpunit      # Run PHPUnit directly
```

## Project Architecture

### Backend Structure (Laravel)
- Standard Laravel 12 application structure
- Models: `app/Models/` (User model present)
- Controllers: `app/Http/Controllers/`
- Database: SQLite default, migrations in `database/migrations/`
- Configuration: Standard Laravel config in `config/`

### Frontend Structure
Complex Vue.js application with multiple entry points:

#### Main Applications
- **Mockup System**: `resources/js/src/mockup/` - Design mockup feedback system
- **Website Comments**: `resources/js/src/website/` - Website commenting widget
- **Dashboard**: `resources/js/src/dashboard/` - Main admin dashboard
- **Setup Wizard**: `resources/js/src/wizard/` - Initial setup flow
- **Shortcodes**: `resources/js/src/shortcodes/` - WordPress-style shortcode system

#### Shared Components
- **UI Components**: `resources/js/src/app/components/ui/` - Reusable UI elements
- **Store/Models**: `resources/js/src/app/store/` - Vuex store and data models
- **Services**: `resources/js/src/app/services/` - API and utility services

#### Build Aliases
Webpack aliases are configured for easier imports:
- `@app` → `./resources/js/src/app/`
- `@models` → `./resources/js/src/app/store/models/`
- `@ui` → `./resources/js/src/app/components/ui/`
- `@sass` → `./resources/css/sass/`
- `@mockup` → `./resources/js/src/mockup/front-end/`
- `@mockup-admin` → `./resources/js/src/mockup/admin/`
- `@website` → `./resources/js/src/website/front-end/`
- `@website-admin` → `./resources/js/src/website/admin/`

### Widget System
The project includes a widget system in the `widget/` directory for embeddable commenting functionality. There's also a legacy WordPress plugin structure in `ph-website-comments/`.

### CSS Architecture
- TailwindCSS with custom prefix "ph-" to avoid conflicts
- SASS files in `resources/css/sass/`
- Component-specific styles organized by feature
- Custom color palette with CSS custom properties for theming

## Key Features
- Embeddable website commenting widgets
- Design mockup feedback system
- User management and permissions
- Real-time commenting and collaboration
- Multi-application architecture supporting different use cases

## Development Notes
- HMR is configured on port 8081
- The application uses Laravel Mix for asset compilation alongside Vite
- ESLint is configured but with many rules disabled (consider reviewing)
- Two ESLint configs present: one for Vue.js (.eslintrc.js) and one for React/TypeScript (.eslintrc.yml)