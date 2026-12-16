# Stage 1: Build React + Vite frontend
FROM node:20-alpine AS frontend-build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY index.html vite.config.js ./
COPY public ./public
COPY src ./src
RUN npm run build

# Stage 2: PHP 8.2 + Apache server
FROM php:8.2-apache

RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates \
    && docker-php-ext-install pdo_mysql \
    && a2enmod rewrite headers \
    && rm -rf /var/lib/apt/lists/*

# Enable .htaccess overrides and increase PHP upload limits
RUN sed -i 's/AllowOverride None/AllowOverride All/g' /etc/apache2/apache2.conf \
    && { \
      echo "upload_max_filesize = 15M"; \
      echo "post_max_size = 16M"; \
      echo "memory_limit = 256M"; \
    } > /usr/local/etc/php/conf.d/uploads.ini

WORKDIR /var/www/html

COPY --from=frontend-build /app/dist ./
COPY api ./api
COPY config ./config
COPY .htaccess ./.htaccess

RUN mkdir -p /var/www/html/assets/uploads \
    && chown -R www-data:www-data /var/www/html

ENV DB_PERSIST_UPLOADS=1

# Bind Apache to Render's dynamic $PORT (fallback 80)
RUN printf '#!/bin/sh\nset -e\nPORT_NUM="${PORT:-80}"\nsed -i "s/Listen 80/Listen ${PORT_NUM}/g" /etc/apache2/ports.conf\nsed -i "s/<VirtualHost \\*:80>/<VirtualHost *:${PORT_NUM}>/g" /etc/apache2/sites-available/000-default.conf\nexec apache2-foreground\n' > /usr/local/bin/render-start.sh \
    && chmod +x /usr/local/bin/render-start.sh

EXPOSE 80
CMD ["/usr/local/bin/render-start.sh"]
