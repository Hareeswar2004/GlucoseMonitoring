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
import { addActivity } from "@/lib/database"

export function ActivityLog() {
  const [activities, setActivities] = useState<{ id: string; type: string; duration: number; time: string }[]>([
    { id: "1", type: "Walking", duration: 30, time: "09:15 AM" },
    { id: "2", type: "Cycling", duration: 45, time: "05:30 PM" },
  ])
  const [showForm, setShowForm] = useState(false)
  const [activityType, setActivityType] = useState("")
  const [duration, setDuration] = useState("")
  const [intensity, setIntensity] = useState("moderate")
  const { toast } = useToast()
  const { user } = useAuth()

  const handleAddActivity = () => {
    if (!activityType || !duration) {
      toast({
        title: "Missing information",
        description: "Please fill in all fields",
        variant: "destructive",
      })
      return
    }

    const newActivity = {
      id: Date.now().toString(),
      type: activityType,
      duration: Number.parseInt(duration),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }

    setActivities([...activities, newActivity])

    if (user) {
      addActivity(user.uid, {
        ...newActivity,
        timestamp: new Date(),
        intensity,
      })
    }

    setActivityType("")
    setDuration("")
    setShowForm(false)

    toast({
      title: "Activity added",
      description: "Your activity has been recorded successfully",
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Activity Log</CardTitle>
        <CardDescription>Track your physical activities</CardDescription>
      </CardHeader>
      <CardContent>
        {activities.length > 0 ? (
          <div className="space-y-4">
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between border-b pb-4">
                <div>
                  <p className="font-medium">{activity.type}</p>
                  <p className="text-sm text-muted-foreground">{activity.duration} minutes</p>
                </div>
                <div className="text-right">
                  <p className="text-sm">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex h-20 items-center justify-center">
            <p className="text-muted-foreground">No activities recorded yet.</p>
          </div>
        )}

        {showForm && (
          <div className="mt-4 space-y-4 border-t pt-4">
            <div className="space-y-2">
              <Label htmlFor="activity-type">Activity Type</Label>
              <Select value={activityType} onValueChange={setActivityType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select activity type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Walking">Walking</SelectItem>
                  <SelectItem value="Running">Running</SelectItem>
                  <SelectItem value="Cycling">Cycling</SelectItem>
                  <SelectItem value="Swimming">Swimming</SelectItem>
                  <SelectItem value="Gym">Gym</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="duration">Duration (minutes)</Label>
              <Input
                id="duration"
                type="number"
                placeholder="e.g., 30"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="intensity">Intensity</Label>
              <Select value={intensity} onValueChange={setIntensity}>
                <SelectTrigger>
                  <SelectValue placeholder="Select intensity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="vigorous">Vigorous</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex space-x-2">
              <Button onClick={handleAddActivity}>Add Activity</Button>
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
            Add Activity
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}

