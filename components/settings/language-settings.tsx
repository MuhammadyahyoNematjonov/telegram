"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

const languages = [
  { code: "uz", name: "O'zbek tili", nativeName: "O'zbek tili" },
  { code: "ru", name: "Русский", nativeName: "Русский" },
  { code: "en", name: "English", nativeName: "English" },
  { code: "tr", name: "Türkçe", nativeName: "Türkçe" },
  { code: "ar", name: "العربية", nativeName: "العربية" },
  { code: "fa", name: "فارسی", nativeName: "فارسی" },
]

export function LanguageSettings() {
  const [selectedLanguage, setSelectedLanguage] = useState("uz")

  return (
    <div className="p-6 max-w-2xl">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Til sozlamalari</h2>
        <p className="text-muted-foreground">Interfeys tilini tanlang</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Interfeys tili</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {languages.map((language) => (
              <Button
                key={language.code}
                variant="ghost"
                className={cn("w-full justify-between h-auto p-4", selectedLanguage === language.code && "bg-accent")}
                onClick={() => setSelectedLanguage(language.code)}
              >
                <div className="text-left">
                  <div className="font-medium text-foreground">{language.nativeName}</div>
                  <div className="text-sm text-muted-foreground">{language.name}</div>
                </div>
                {selectedLanguage === language.code && <Check className="h-5 w-5 text-primary" />}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="mt-6 p-4 rounded-lg bg-muted">
        <h3 className="font-medium text-foreground mb-2">Eslatma</h3>
        <p className="text-sm text-muted-foreground">
          Tilni o'zgartirgandan so'ng, ilova qayta yuklanadi va barcha matnlar yangi tilda ko'rsatiladi.
        </p>
      </div>
    </div>
  )
}
