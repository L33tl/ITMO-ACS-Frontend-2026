# Фронтенд «Столик» — статический сайт на nginx (лабораторная работа №1)
FROM nginx:1.27-alpine

# Конфигурация: статика + прокси /api на backend
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Страницы
COPY index.html login.html register.html \
     restaurants.html restaurant.html profile.html \
     /usr/share/nginx/html/

# Ресурсы
COPY css /usr/share/nginx/html/css
COPY js /usr/share/nginx/html/js

EXPOSE 80

HEALTHCHECK --interval=15s --timeout=3s --retries=5 \
    CMD wget --quiet --tries=1 --spider http://127.0.0.1/ || exit 1
