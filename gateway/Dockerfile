FROM golang:1.21-alpine

WORKDIR /app


RUN go mod init gateway || true


RUN go get github.com/gofiber/fiber/v2
RUN go get github.com/gofiber/fiber/v2/middleware/cors

COPY . .
RUN go build -o main .

CMD ["./main"]