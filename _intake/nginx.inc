# Include inside a dedicated TLS server block. No other location blocks.
access_log off;
error_log /dev/null;
client_max_body_size 12k;
client_body_buffer_size 16k;
client_body_timeout 10s;
location ~ ^/(leads|slots)$ {
    if ($args != "") { return 400; }
    proxy_set_header Authorization "";
    proxy_set_header Cookie "";
    proxy_set_header X-Forwarded-For "";
    proxy_set_header X-Real-IP "";
    proxy_set_header X-Forwarded-Proto https;
    proxy_pass http://127.0.0.1:8710;
    proxy_connect_timeout 3s;
    proxy_read_timeout 14s;
}
location / { return 404; }
