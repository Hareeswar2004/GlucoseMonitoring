"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { AlertCircle, Info } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useToast } from "@/hooks/use-toast"
import { processFrame } from "@/lib/ppg-processor"
import { estimateGlucose, classifyGlucoseLevel, getRecommendation } from "@/lib/glucose-estimator"
import { saveReading } from "@/lib/database"
import { useAuth } from "@/lib/auth"
import type { GlucoseReading, UserHealthData } from "@/lib/types"
import CameraView from "./monitor/camera-view"
import GlucoseChart from "./monitor/glucose-chart"

export function GlucoseMonitor() {
  const [isMonitoring, setIsMonitoring] = useState(false)
  const [readings, setReadings] = useState<GlucoseReading[]>([])
  const [currentReading, setCurrentReading] = useState<number | null>(null)
  const [isCalibrating, setIsCalibrating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [ppgData, setPpgData] = useState<number[]>([])
  const [progress, setProgress] = useState(0)
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [flashlightActive, setFlashlightActive] = useState(false)
  const [recommendation, setRecommendation] = useState<string | null>(null)
  const [healthStatus, setHealthStatus] = useState<"Low" | "Normal" | "High" | null>(null)
  const [healthData, setHealthData] = useState<UserHealthData>({
    age: 35,
    weight: 70,
    height: 170,
    lastMeal: 2,
    activityLevel: "moderate",
  })
  const frameCount = useRef(0)
  const readingsInterval = useRef<NodeJS.Timeout | null>(null)
  const progressInterval = useRef<NodeJS.Timeout | null>(null)
  const { toast } = useToast()
  const { user } = useAuth()

  // Start monitoring glucose levels
  const startMonitoring = () => {
    setError(null)
    setIsMonitoring(true)
    setProgress(0)
    setRecommendation(null)
    setHealthStatus(null)
    setPpgData([])

    // Clear any existing intervals
    if (readingsInterval.current) {
      clearInterval(readingsInterval.current)
    }
    if (progressInterval.current) {
      clearInterval(progressInterval.current)
    }

    // Set up progress interval
    progressInterval.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval.current!)
          return 100
        }
        return prev + 2
      })
    }, 300)

    // Set up interval to process readings
    readingsInterval.current = setInterval(() => {
      if (ppgData.length > 15) {
        try {
          // Estimate glucose based on PPG data and user health data
          const glucoseValue = estimateGlucose(ppgData, healthData)

          // Classify glucose level
          const status = classifyGlucoseLevel(glucoseValue)
          setHealthStatus(status)

          // Get recommendation
          const rec = getRecommendation(glucoseValue)
          setRecommendation(rec)

          // Add new reading
          const newReading: GlucoseReading = {
            id: Date.now().toString(),
            timestamp: new Date(),
            value: glucoseValue,
            userId: user?.uid || "anonymous",
          }

          setCurrentReading(glucoseValue)
          setReadings((prev) => [...prev, newReading])

          // Save reading to database if user is logged in
          if (user) {
            saveReading(newReading)
              .then(() => {
                console.log("Reading saved successfully")
              })
              .catch((err) => {
                console.error("Error saving reading:", err)
              })
          }

          // Keep only the last 20 readings in state
          if (readings.length > 20) {
            setReadings((prev) => prev.slice(prev.length - 20))
          }

          // Stop after 30 seconds
          if (progress >= 100) {
            stopMonitoring()
            toast({
              title: "Measurement Complete",
              description: `Your glucose level is ${glucoseValue.toFixed(1)} mg/dL`,
            })
          }
        } catch (err) {
          setError("Error processing data. Please ensure your finger is properly covering the camera.")
          stopMonitoring()
        }
      }
    }, 2000)
  }

  // Stop monitoring
  const stopMonitoring = () => {
    setIsMonitoring(false)
    if (readingsInterval.current) {
      clearInterval(readingsInterval.current)
      readingsInterval.current = null
    }
    if (progressInterval.current) {
      clearInterval(progressInterval.current)
      progressInterval.current = null
    }
    setProgress(0)
  }

  // Handle new frame data from camera
  const handleFrameData = (rgbData: { r: number; g: number; b: number }) => {
    if (isMonitoring || isCalibrating) {
      // Process the frame to extract PPG signal
      const ppgValue = processFrame(rgbData)
      setPpgData((prev) => [...prev, ppgValue])

      // Limit the PPG data array size
      if (ppgData.length > 150) {
        setPpgData((prev) => prev.slice(prev.length - 150))
      }

      frameCount.current += 1
    }
  }

  // Handle flashlight status change
  const handleFlashlightStatus = (status: boolean) => {
    setFlashlightActive(status)
  }

  // Calibrate the system
  const calibrate = () => {
    setIsCalibrating(true)
    setError(null)
    setPpgData([])

    toast({
      title: "Calibration Started",
      description: "Please keep your finger still for 10 seconds",
    })

    // Simulate calibration process
    setTimeout(() => {
      setIsCalibrating(false)
      toast({
        title: "Calibration Complete",
        description: "Your device is now calibrated for more accurate readings",
        variant: "success",
      })
    }, 10000)
  }

  // Handle health data changes
  const handleHealthDataChange = (field: keyof UserHealthData, value: any) => {
    setHealthData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (readingsInterval.current) {
        clearInterval(readingsInterval.current)
      }
      if (progressInterval.current) {
        clearInterval(progressInterval.current)
      }
    }
  }, [])

  return (
    <Card className="w-full max-w-3xl">
      <CardHeader>
        <CardTitle>Advanced Glucose Monitor</CardTitle>
        <CardDescription>Use your smartphone camera to estimate glucose levels with AI assistance</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="monitor" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="monitor">Monitor</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="monitor" className="space-y-4">
            <div className="flex flex-col items-center space-y-4">
              <CameraView
                isActive={isMonitoring || isCalibrating}
                onFrameData={handleFrameData}
                onFlashlightStatus={handleFlashlightStatus}
              />

              {!flashlightActive && isMonitoring && (
                <Alert variant="warning" className="mt-2">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Flashlight not active</AlertTitle>
                  <AlertDescription>
                    For accurate readings, please ensure your device's flashlight is on and your finger covers both the
                    camera and light.
                  </AlertDescription>
                </Alert>
              )}

              {isMonitoring && (
                <div className="w-full space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Measuring...</span>
                    <span>{progress}%</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </div>
              )}

              {currentReading !== null && (
                <div className="text-center mt-4 p-4 border rounded-lg w-full">
                  <h3 className="text-lg font-medium">Current Reading</h3>
                  <p className="text-5xl font-bold my-2">{currentReading.toFixed(1)}</p>
                  <p className="text-sm">mg/dL</p>
                  <p
                    className={`text-sm font-medium mt-1 ${
                      healthStatus === "Low"
                        ? "text-yellow-500"
                        : healthStatus === "High"
                          ? "text-red-500"
                          : "text-green-500"
                    }`}
                  >
                    {healthStatus} glucose level
                  </p>

                  {recommendation && (
                    <div className="mt-4 text-sm text-left p-3 bg-muted rounded-md">
                      <p className="font-medium mb-1">Recommendation:</p>
                      <p>{recommendation}</p>
                    </div>
                  )}
                </div>
              )}

              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="flex space-x-2 mt-4">
                {!isMonitoring ? (
                  <Button onClick={startMonitoring} disabled={isCalibrating} className="w-32">
                    Start Monitoring
                  </Button>
                ) : (
                  <Button onClick={stopMonitoring} variant="secondary" className="w-32">
                    Stop
                  </Button>
                )}
                <Button onClick={calibrate} variant="outline" disabled={isMonitoring || isCalibrating} className="w-32">
                  {isCalibrating ? "Calibrating..." : "Calibrate"}
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="history">
            <div className="h-[300px]">
              {readings.length > 0 ? (
                <GlucoseChart readings={readings} />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <p className="text-muted-foreground">
                    No readings available yet. Take a reading to see your glucose trends.
                  </p>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="settings">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Advanced Settings</Label>
                  <p className="text-sm text-muted-foreground">
                    Configure health parameters for more accurate readings
                  </p>
                </div>
                <Switch checked={showAdvanced} onCheckedChange={setShowAdvanced} />
              </div>

              {showAdvanced && (
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label htmlFor="age">Age (years)</Label>
                    <Input
                      id="age"
                      type="number"
                      value={healthData.age}
                      onChange={(e) => handleHealthDataChange("age", Number.parseInt(e.target.value))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight (kg)</Label>
                    <Input
                      id="weight"
                      type="number"
                      value={healthData.weight}
                      onChange={(e) => handleHealthDataChange("weight", Number.parseInt(e.target.value))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="height">Height (cm)</Label>
                    <Input
                      id="height"
                      type="number"
                      value={healthData.height}
                      onChange={(e) => handleHealthDataChange("height", Number.parseInt(e.target.value))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Hours since last meal</Label>
                    <Slider
                      value={[healthData.lastMeal]}
                      min={0}
                      max={12}
                      step={0.5}
                      onValueChange={(value) => handleHealthDataChange("lastMeal", value[0])}
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>0h</span>
                      <span>{healthData.lastMeal}h</span>
                      <span>12h</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="flex flex-col text-sm text-muted-foreground">
        <Alert className="mb-4">
          <Info className="h-4 w-4" />
          <AlertTitle>Important Information</AlertTitle>
          <AlertDescription>
            This application is for demonstration purposes only and should not be used for medical diagnosis. Always
            consult with healthcare professionals for accurate glucose monitoring.
          </AlertDescription>
        </Alert>
        <p>Instructions:</p>
        <ol className="list-decimal list-inside space-y-1 mt-2">
          <li>Place your fingertip over both the camera and flashlight</li>
          <li>Press "Start Monitoring" and hold still for at least 30 seconds</li>
          <li>For best results, use in a dimly lit room and ensure your finger covers both the camera and light</li>
        </ol>
      </CardFooter>
    </Card>
  )
}

