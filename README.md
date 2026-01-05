# Supabase Config UI Editor

A modern web-based editor for Supabase configuration files built with Next.js and shadcn/ui.

## Features

- **Visual Configuration Editor**: Edit your Supabase `config.toml` file through an intuitive web interface
- **Organized Tabs**: Configuration options are organized into logical sections:
  - General: Project settings, Studio, and Realtime
  - Database: PostgreSQL, connection pooling, migrations, and seeds
  - API: REST API, GraphQL, and TLS settings
  - Auth: Authentication, user management, and security
  - Email: Email authentication and testing
  - SMS: SMS authentication and Twilio integration
  - Storage: File storage, S3 protocol, and analytics
  - Analytics: Analytics backend and Edge Runtime
- **Import/Export**: Import existing TOML files and export your configuration
- **Real-time Validation**: Visual feedback for configuration changes
- **Modern UI**: Built with shadcn/ui components for a polished experience

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Editing Configuration

1. Use the tabbed interface to navigate between different configuration sections
2. Toggle switches, input fields, and dropdowns to modify settings
3. Add or remove array items (like schemas, redirect URLs, etc.) using the provided buttons
4. Changes are tracked automatically - unsaved changes will be indicated in the header

### Import/Export

- **Import**: Click "Import TOML" to load an existing `config.toml` file
- **Export**: Click "Export TOML" to download your current configuration as a TOML file
- **Save**: Click "Save Config" to persist changes (currently downloads the file)

### Configuration Sections

#### General Tab
- Project ID and basic settings
- Supabase Studio configuration
- Realtime functionality

#### Database Tab
- PostgreSQL connection settings
- Connection pooler configuration
- Database migrations and seeding
- Network restrictions

#### API Tab
- REST API and GraphQL settings
- Schema exposure configuration
- TLS/HTTPS settings

#### Auth Tab
- Authentication providers and settings
- User registration and security
- Rate limiting configuration
- Multi-factor authentication
- External OAuth providers

#### Email Tab
- Email authentication settings
- OTP configuration
- Email testing with Inbucket

#### SMS Tab
- SMS authentication settings
- Twilio provider configuration
- SMS templates and rate limiting

#### Storage Tab
- File storage configuration
- S3 protocol settings
- Analytics and vector storage
- Experimental features

#### Analytics Tab
- Analytics backend configuration
- Edge Runtime settings
- Deno version selection

## Technology Stack

- **Framework**: Next.js 16 with App Router
- **UI Components**: shadcn/ui with Radix UI primitives
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Language**: TypeScript

## Project Structure

```
supabase-config-ui/
├── app/                    # Next.js app directory
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── config-tabs/       # Configuration tab components
│   ├── supabase-config-editor.tsx  # Main editor component
│   └── file-upload.tsx    # File upload utility
├── lib/
│   ├── utils.ts          # Utility functions
│   └── toml-utils.ts     # TOML parsing/generation
└── public/               # Static assets
```

## Configuration Reference

This editor supports all standard Supabase configuration options as documented in the [official Supabase CLI documentation](https://supabase.com/docs/guides/local-development/cli/config).

## Development

### Adding New Configuration Options

1. Update the `SupabaseConfig` interface in `lib/toml-utils.ts`
2. Add the new fields to the appropriate tab component in `components/config-tabs/`
3. Update the TOML generation function in `lib/toml-utils.ts`

### Creating New Tabs

1. Create a new tab component in `components/config-tabs/`
2. Import and add it to the main editor in `components/supabase-config-editor.tsx`
3. Add the tab trigger to the `TabsList`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.