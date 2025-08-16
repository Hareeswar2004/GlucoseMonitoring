"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/lib/auth"
import { addMeal } from "@/lib/database"

export function MealTracker() {
  const [meals, setMeals] = useState<{ id: string; name: string; carbs: number; time: string }[]>([
    { id: "1", name: "Breakfast", carbs: 45, time: "08:30 AM" },
    { id: "2", name: "Lunch", carbs: 60, time: "12:45 PM" },
  ])
  const [showForm, setShowForm] = useState(false)
  const [mealName, setMealName] = useState("")
  const [carbs, setCarbs] = useState("")
  const [mealType, setMealType] = useState("meal")
  const { toast } = useToast()
  const { user } = useAuth()

  const handleAddMeal = () => {
    if (!mealName || !carbs) {
      toast({
        title: "Missing information",
        description: "Please fill in all fields",
        variant: "destructive",
      })
      return
    }

    const newMeal = {
      id: Date.now().toString(),
      name: mealName,
      carbs: Number.parseInt(carbs),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }

    setMeals([...meals, newMeal])

    if (user) {
      addMeal(user.uid, {
        ...newMeal,
        timestamp: new Date(),
        type: mealType,
      })
    }

    setMealName("")
    setCarbs("")
    setShowForm(false)

    toast({
      title: "Meal added",
      description: "Your meal has been recorded successfully",
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Meal Tracker</CardTitle>
        <CardDescription>Track your meals and carbohydrate intake</CardDescription>
      </CardHeader>
      <CardContent>
        {meals.length > 0 ? (
          <div className="space-y-4">
            {meals.map((meal) => (
              <div key={meal.id} className="flex items-center justify-between border-b pb-4">
                <div>
                  <p className="font-medium">{meal.name}</p>
                  <p className="text-sm text-muted-foreground">{meal.carbs}g carbs</p>
                </div>
                <div className="text-right">
                  <p className="text-sm">{meal.time}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex h-20 items-center justify-center">
            <p className="text-muted-foreground">No meals recorded yet.</p>
          </div>
        )}

        {showForm && (
          <div className="mt-4 space-y-4 border-t pt-4">
            <div className="space-y-2">
              <Label htmlFor="meal-name">Meal Name</Label>
              <Input
                id="meal-name"
                placeholder="e.g., Dinner"
                value={mealName}
                onChange={(e) => setMealName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="carbs">Carbohydrates (g)</Label>
              <Input
                id="carbs"
                type="number"
                placeholder="e.g., 45"
                value={carbs}
                onChange={(e) => setCarbs(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="meal-type">Meal Type</Label>
              <Select value={mealType} onValueChange={setMealType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select meal type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="breakfast">Breakfast</SelectItem>
                  <SelectItem value="lunch">Lunch</SelectItem>
                  <SelectItem value="dinner">Dinner</SelectItem>
                  <SelectItem value="snack">Snack</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex space-x-2">
              <Button onClick={handleAddMeal}>Add Meal</Button>
              <Button variant="outline" onClick={() => setShowForm(false)}>
                Cancel
              </Button>
            </div>
          </div>
        )}
      </CardContent>
      {!showForm && (
        <CardFooter>
          <Button variant="outline" className="w-full" onClick={() => setShowForm(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Meal
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}

