# --------------------- 构建阶段
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

COPY . .
RUN npm run build

# --------------------- 运行阶段
FROM node:20-alpine AS runner

WORKDIR /app

# ✅ Alpine 兼容的用户创建方式
RUN addgroup -g 1001 -S nodejs && \
    adduser -u 1001 -S nestuser -G nodejs

# 复制 package.json 并安装依赖
COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

# 复制编译后的代码
COPY --from=builder /app/dist ./dist

# 设置正确的文件权限
RUN chown -R nestuser:nodejs /app

# 切换到非 root 用户
USER nestuser

EXPOSE 3000

CMD ["node", "dist/main"]