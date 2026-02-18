import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { registerChatRoutes } from "./replit_integrations/chat";
import OpenAI from "openai";
import { z } from "zod";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Register chat routes from the blueprint
  registerChatRoutes(app);

  // Analyze endpoint
  app.post(api.scans.analyze.path, async (req, res) => {
    try {
      const { url, qrData, upiId, merchantName, preliminaryScore } = api.scans.analyze.input.parse(req.body);

      const prompt = `
        You are an advanced AI Fraud Detection Engine specialized in QR-based phishing and payment diversion attacks.

        INPUT:
        - QR Code Data: ${qrData || "N/A"}
        - Extracted URL: ${url || "N/A"}
        - Extracted UPI ID / Payment ID: ${upiId || "N/A"}
        - Displayed Merchant Name: ${merchantName || "N/A"}
        - Preliminary Rule-Based Risk Score: ${preliminaryScore}

        Perform the following analysis:
        1. QR Payload Analysis: Detect URLs, UPI IDs, redirects, shortened links, or obfuscation.
        2. Domain Entropy Analysis: Evaluate domain randomness, typosquatting, suspicious TLDs.
        3. Brand & Merchant Legitimacy: Verify domain/UPI ID matches official brand/merchant. Detect impersonation.
        4. URL Structure Anomaly Detection: Detect IPs, suspicious params, base64 strings, unusual ports.
        5. Payment Redirection Risk: Check for receiver mismatch or urgency manipulation.
        6. Merchant Ownership Verification: Check payment receiver name consistency and QR tampering.

        Then determine:
        1. Final Classification (Legitimate, Suspicious, Phishing, Payment Diversion, Merchant Impersonation)
        2. Confidence Level (0-100%)
        3. Risk Severity (Low, Medium, High, Critical)
        4. Attack Scenario Simulation: How user could be exploited.
        5. Defensive Action: Recommended mitigation steps.

        Respond in structured JSON format with the following keys:
        - classification (string)
        - confidenceLevel (string, e.g. "95%")
        - riskSeverity (string: Low, Medium, High, Critical)
        - riskScore (number: 0-100)
        - analysis (object with keys: qrPayload, domainEntropy, brandLegitimacy, urlStructure, paymentRisk, merchantVerification)
        - attackScenario (string)
        - defensiveAction (string)
      `;

      const response = await openai.chat.completions.create({
        model: "gpt-5.1",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
      });

      const result = JSON.parse(response.choices[0]?.message?.content || "{}");
      
      const scanData = {
        url,
        qrData,
        upiId,
        merchantName,
        riskScore: result.riskScore || preliminaryScore,
        result,
      };

      const savedScan = await storage.createScan(scanData);
      res.status(200).json(savedScan);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", details: err.errors });
      }
      console.error("Analysis error:", err);
      res.status(500).json({ message: "Analysis failed" });
    }
  });

  // List scans
  app.get(api.scans.list.path, async (req, res) => {
    const scans = await storage.getScans();
    res.json(scans);
  });

  // Get scan
  app.get(api.scans.get.path, async (req, res) => {
    const scan = await storage.getScan(Number(req.params.id));
    if (!scan) {
      return res.status(404).json({ message: "Scan not found" });
    }
    res.json(scan);
  });

  // Seed database with example scans if empty
  const existingScans = await storage.getScans();
  if (existingScans.length === 0) {
    const seedScans = [
      {
        url: "https://safe-bank-login.com/secure",
        riskScore: 5,
        result: {
          classification: "Legitimate",
          confidenceLevel: "98%",
          riskSeverity: "Low",
          riskScore: 5,
          analysis: {
            domainEntropy: "Low",
            brandLegitimacy: "Verified",
            urlStructure: "Normal",
            paymentRisk: "None"
          },
          attackScenario: "None detected.",
          defensiveAction: "None required."
        }
      },
      {
        url: "http://pay-pal-security-alert.x.y.z/login",
        riskScore: 92,
        result: {
          classification: "Phishing",
          confidenceLevel: "95%",
          riskSeverity: "Critical",
          riskScore: 92,
          analysis: {
            domainEntropy: "High",
            brandLegitimacy: "Impersonation suspected",
            urlStructure: "Suspicious subdomain nesting",
            paymentRisk: "High"
          },
          attackScenario: "User is redirected to a fake login page to harvest credentials.",
          defensiveAction: "Block access immediately."
        }
      }
    ];

    for (const scan of seedScans) {
      await storage.createScan(scan);
    }
  }

  return httpServer;
}
