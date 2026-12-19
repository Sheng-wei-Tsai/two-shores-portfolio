# Run inside _intake. Only the public factory belongs on this socket.
bind = '127.0.0.1:8710'
workers = 1
worker_class = 'sync'
timeout = 15
umask = 0o077
accesslog = None
errorlog = '/dev/null'
limit_request_line = 1024
limit_request_fields = 40
limit_request_field_size = 4096
