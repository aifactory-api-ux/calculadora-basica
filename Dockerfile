# Dockerfile for Calculadora Básica Web
# Multi-stage build for static frontend application

# Stage 1: Builder (not needed for plain HTML/CSS/JS, but included for potential future builds)
FROM node:18-alpine AS builder
WORKDIR /app
RUN echo "Builder stage - ready for future optimizations"

# Stage 2: Runtime
FROM nginx:alpine

# Create non-root user for security
RUN addgroup -g 1000 -S appgroup && \
    adduser -u 1000 -S appuser -G appgroup

# Copy static files to nginx web root
COPY --chown=appuser:appgroup src/ /usr/share/nginx/html/

# Expose port 80
EXPOSE 80

# Healthcheck
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost/ || exit 1

# Run nginx as non-root user
USER appuser

CMD ["nginx", "-g", "daemon off;"]
