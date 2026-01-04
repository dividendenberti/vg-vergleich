# VG-Vergleich - Versicherungsvergleich Application

Secure insurance comparison application with PDF upload and comparison features.

## Features

- Secure authentication via Supabase
- Upload and compare insurance PDFs (up to 4 providers)
- View comparison history
- Responsive design
- Environment-based configuration
- Docker support for easy deployment

## Security Features

- ✅ No hardcoded credentials in client code
- ✅ Server-side environment variables
- ✅ Security headers (Helmet.js)
- ✅ XSS protection with HTML escaping
- ✅ Content Security Policy (CSP)
- ✅ Non-root Docker container

## Deployment on Coolify

### Prerequisites

- Coolify instance running
- GitHub repository connected

### Environment Variables

Set these in Coolify's environment variable settings:

```env
SUPABASE_URL=https://server02.supabase.zaruba-edv.at
SUPABASE_ANON_KEY=your_supabase_anon_key
N8N_WEBHOOK_URL=https://n8n-nocodb.auralesen.at/webhook-test/vg2
N8N_MENU_URL=https://n8n-nocodb.auralesen.at/webhook/menu
N8N_HIST_URL=https://n8n-nocodb.auralesen.at/webhook/hist
N8N_AUTH_TOKEN=your_auth_token
PORT=3000
NODE_ENV=production
```

### Deployment Steps

1. **Create New Application in Coolify**
   - Type: Docker
   - Source: GitHub repository

2. **Configure Build Settings**
   - Build Pack: Dockerfile
   - Dockerfile Location: `./Dockerfile`

3. **Set Environment Variables**
   - Add all required variables from above
   - **Important:** Use secure, random tokens in production

4. **Configure Network**
   - Port: 3000
   - Enable Public Access

5. **Deploy**
   - Click "Deploy"
   - Monitor build logs

### Health Check

The application includes a health check endpoint at `/health`

Access it at: `https://your-domain.com/health`

## Local Development

### Setup

```bash
# Install dependencies
npm install

# Copy environment example
cp .env.example .env

# Edit .env with your credentials
nano .env

# Start server
npm start
```

### Development Mode

```bash
npm run dev
```

Server runs on http://localhost:3000

## File Structure

```
vg-vergleich/
├── server.js           # Express server with security
├── package.json        # Node.js dependencies
├── Dockerfile          # Docker configuration
├── .dockerignore       # Docker ignore patterns
├── .env.example        # Environment template
├── .gitignore          # Git ignore patterns
├── public/             # Static files served by Express
│   ├── login.html      # Login page
│   └── vg2.html        # Main application
└── README.md           # This file
```

## API Endpoints

### Client Endpoints

- `GET /` - Main application (vg2.html)
- `GET /login` - Login page
- `GET /api/config` - Get configuration (credentials injected at runtime)
- `GET /health` - Health check

### External APIs (n8n)

- `POST /webhook-test/vg2` - Submit comparison
- `GET /webhook/menu` - Get prompt options
- `GET /webhook/hist` - Get comparison history

## Security Notes

### Production Checklist

- ✅ Change all default tokens
- ✅ Use strong, random passwords
- ✅ Enable HTTPS
- ✅ Regular security updates
- ✅ Monitor application logs
- ✅ Backup database regularly

### HTTPS

Coolify automatically provides HTTPS via Let's Encrypt. Ensure:
- Domain is properly configured
- SSL certificate is valid

## Troubleshooting

### Application won't start

1. Check environment variables are set
2. Verify all required variables exist
3. Check logs: `docker logs <container-id>`

### Cannot access application

1. Check firewall settings
2. Verify port 3000 is exposed
3. Check Coolify proxy configuration

### Configuration not loading

1. Verify `/api/config` endpoint returns data
2. Check browser console for errors
3. Ensure server is running

## License

ISC

## Author

dividendenberti (office@zaruba-edv.at)
