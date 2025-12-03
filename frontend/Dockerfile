FROM node:18-alpine

WORKDIR /app

COPY package.json .
RUN npm install

COPY . .

# เปิด Port 3001 (เพื่อไม่ให้ชนกับ Golang 3000)
CMD ["npm", "run", "dev", "--", "-p", "3001"]