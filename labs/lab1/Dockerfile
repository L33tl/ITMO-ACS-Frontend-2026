FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY index.html login.html register.html \
     restaurants.html restaurant.html profile.html \
     /usr/share/nginx/html/

COPY css /usr/share/nginx/html/css
COPY js /usr/share/nginx/html/js

COPY img /usr/share/nginx/html/img

EXPOSE 80

HEALTHCHECK --interval=15s --timeout=3s --retries=5 \
    CMD wget --quiet --tries=1 --spider http://127.0.0.1/ || exit 1
