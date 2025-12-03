package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io/ioutil"
	"log"
	"net/http"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors" 
)

type UserRequest struct {
	Text string `json:"text"`
}
type Response struct {
	Message string      `json:"message"`
	Data    interface{} `json:"data"`
}

func main() {
	app := fiber.New()

	app.Use(cors.New(cors.Config{
		AllowOrigins: "*",
		AllowHeaders: "Origin, Content-Type, Accept",
	}))

	aiServiceURL := "http://ai-service:5001/analyze"

	app.Get("/", func(c *fiber.Ctx) error {
		return c.SendString("🚀 Golang Gateway is Running!")
	})

	app.Post("/api/analyze", func(c *fiber.Ctx) error {
	
		var req UserRequest
		if err := c.BodyParser(&req); err != nil {
			return c.Status(400).JSON(fiber.Map{"error": "Invalid JSON"})
		}
		
		jsonData, _ := json.Marshal(req)
		resp, err := http.Post(aiServiceURL, "application/json", bytes.NewBuffer(jsonData))
		if err != nil {
			return c.Status(503).JSON(fiber.Map{"error": "AI Service Unavailable", "details": err.Error()})
		}
		defer resp.Body.Close()

		body, _ := ioutil.ReadAll(resp.Body)
		if resp.StatusCode != http.StatusOK {
			return c.Status(resp.StatusCode).JSON(fiber.Map{"error": "AI Service Failed", "details": string(body)})
		}

		var aiResult interface{}
		json.Unmarshal(body, &aiResult)

		return c.JSON(Response{Message: "Success via Golang Gateway", Data: aiResult})
	})

	fmt.Println("Gateway listening on port 3000...")
	log.Fatal(app.Listen(":3000"))
}