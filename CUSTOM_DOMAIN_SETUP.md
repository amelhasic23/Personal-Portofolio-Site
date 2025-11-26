# Custom Domain Configuration

## For GitHub Pages

If you want to use a custom domain with GitHub Pages, follow these steps:

1. **Purchase a domain** from a domain registrar (e.g., GoDaddy, Namecheap, Cloudflare, etc.)

2. **Create a CNAME file** in the root of your repository:
   ```
   yourdomain.com
   ```

3. **Configure DNS records** at your domain registrar:
   - For apex domain (example.com):
     ```
     A Record: @ -> 185.199.108.153
     A Record: @ -> 185.199.109.153  
     A Record: @ -> 185.199.110.153
     A Record: @ -> 185.199.111.153
     ```
   
   - For subdomain (www.example.com):
     ```
     CNAME Record: www -> yourusername.github.io
     ```

4. **Enable custom domain in GitHub Pages settings**:
   - Go to your repository settings
   - Scroll to GitHub Pages section
   - Enter your custom domain
   - Enable "Enforce HTTPS"

## For Netlify

1. **Connect your repository** to Netlify
2. **Add custom domain** in Netlify dashboard
3. **Configure DNS** (Netlify provides instructions)
4. **SSL certificate** is automatically provisioned

## For Vercel

1. **Deploy project** to Vercel
2. **Add domain** in project settings
3. **Configure DNS records**:
   ```
   A Record: @ -> 76.76.19.61
   CNAME Record: www -> cname.vercel-dns.com
   ```

## For Custom Server

If you want to host on your own server:

1. **Upload files** to your web server
2. **Configure web server** (Apache/Nginx)
3. **Set up SSL certificate** (Let's Encrypt recommended)

### Apache Configuration (.htaccess)
```apache
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Cache static assets
<filesMatch "\.(css|js|png|jpg|jpeg|gif|ico|svg)$">
    ExpiresActive On
    ExpiresDefault "access plus 1 month"
</filesMatch>
```

### Nginx Configuration
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl;
    server_name yourdomain.com www.yourdomain.com;
    
    ssl_certificate /path/to/certificate.crt;
    ssl_certificate_key /path/to/private.key;
    
    root /path/to/your/website;
    index index.html;
    
    location / {
        try_files $uri $uri/ =404;
    }
    
    # Cache static files
    location ~* \.(css|js|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1M;
        add_header Cache-Control "public, immutable";
    }
}
```