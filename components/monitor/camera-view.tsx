"use client"

import { useRef, useEffect, useState } from "react"
import { Camera, AlertCircle, Flashlight } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Button } from "@/components/ui/button"

interface CameraViewProps {
  isActive: boolean
  onFrameData: (data: { r: number; g: number; b: number }) => void
  onFlashlightStatus?: (status: boolean) => void
}

export default function CameraView({ isActive, onFrameData, onFlashlightStatus }: CameraViewProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const [hasCamera, setHasCamera] = useState(true)
  const [isCameraReady, setIsCameraReady] = useState(false)
  const [torchSupported, setTorchSupported] = useState(false)
  const [torchActive, setTorchActive] = useState(false)
  const [manualTorchControl, setManualTorchControl] = useState(false)
  const frameProcessorRef = useRef<number | null>(null)
  const { toast } = useToast()

  // Initialize camera
  useEffect(() => {
    async function setupCamera() {
      try {
        // Request camera access with flashlight (torch) if possible
        const constraints: MediaStreamConstraints = {
          video: {
            facingMode: "environment", // Use back camera if available
            width: { ideal: 320 },
            height: { ideal: 240 },
          },
        }

        const stream = await navigator.mediaDevices.getUserMedia(constraints)
        streamRef.current = stream

        if (videoRef.current) {
          videoRef.current.srcObject = stream
          setIsCameraReady(true)
          setHasCamera(true)
        }

        // Check if torch is supported
        const track = stream.getVideoTracks()[0]
        const capabilities = track.getCapabilities()

        if (capabilities.torch) {
          setTorchSupported(true)
          setManualTorchControl(true)

          // Try to turn on flashlight if active
          if (isActive) {
            await turnOnTorch(track)
          }
        } else {
          toast({
            title: "Flashlight not available",
            description: "Your device doesn't support flashlight control. Please use in a well-lit environment.",
            variant: "warning",
          })
        }
      } catch (err) {
        console.error("Error accessing camera:", err)
        setHasCamera(false)
        toast({
          title: "Camera access denied",
          description: "Please allow camera access to use the glucose monitor",
          variant: "destructive",
        })
      }
    }

    if (isActive && !streamRef.current) {
      setupCamera()
    }

    return () => {
      if (frameProcessorRef.current) {
        cancelAnimationFrame(frameProcessorRef.current)
        frameProcessorRef.current = null
      }
    }
  }, [isActive, toast])

  // Turn on torch/flashlight
  const turnOnTorch = async (track: MediaStreamTrack) => {
    try {
      await track.applyConstraints({
        advanced: [{ torch: true }],
      })
      setTorchActive(true)
      if (onFlashlightStatus) onFlashlightStatus(true)

      toast({
        title: "Flashlight activated",
        description: "Using your device's flashlight for better readings",
      })
    } catch (error) {
      console.error("Error turning on flashlight:", error)
      setTorchActive(false)
      if (onFlashlightStatus) onFlashlightStatus(false)

      toast({
        title: "Flashlight error",
        description: "Could not activate your device's flashlight. Results may be less accurate.",
        variant: "warning",
      })
    }
  }

  // Turn off torch/flashlight
  const turnOffTorch = async (track: MediaStreamTrack) => {
    try {
      await track.applyConstraints({
        advanced: [{ torch: false }],
      })
      setTorchActive(false)
      if (onFlashlightStatus) onFlashlightStatus(false)
    } catch (error) {
      console.error("Error turning off flashlight:", error)
    }
  }

  // Toggle torch manually
  const toggleTorch = async () => {
    if (!streamRef.current) return

    const track = streamRef.current.getVideoTracks()[0]
    if (!track) return

    if (torchActive) {
      await turnOffTorch(track)
    } else {
      await turnOnTorch(track)
    }
  }

  // Clean up camera resources when component unmounts
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        const tracks = streamRef.current.getTracks()
        tracks.forEach((track) => {
          // Turn off torch if it was on
          if (torchSupported && torchActive) {
            try {
              track.applyConstraints({
                advanced: [{ torch: false }],
              })
            } catch (e) {
              console.log("Error turning off torch:", e)
            }
          }
          track.stop()
        })
        streamRef.current = null
      }
    }
  }, [torchSupported, torchActive])

  // Handle torch when active state changes
  useEffect(() => {
    if (!streamRef.current || !torchSupported) return

    const track = streamRef.current.getVideoTracks()[0]
    if (!track) return

    if (isActive) {
      turnOnTorch(track)
    } else {
      turnOffTorch(track)
    }
  }, [isActive, torchSupported])

  // Process video frames when camera is active
  useEffect(() => {
    if (!isActive || !isCameraReady) {
      if (frameProcessorRef.current) {
        cancelAnimationFrame(frameProcessorRef.current)
        frameProcessorRef.current = null
      }
      return
    }

    const processFrame = () => {
      if (!videoRef.current || !canvasRef.current || !isActive) return

      const video = videoRef.current
      const canvas = canvasRef.current
      const context = canvas.getContext("2d")

      if (!context || video.readyState !== video.HAVE_ENOUGH_DATA) {
        frameProcessorRef.current = requestAnimationFrame(processFrame)
        return
      }

      // Set canvas dimensions to match video
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight

      // Draw the current video frame to the canvas
      context.drawImage(video, 0, 0, canvas.width, canvas.height)

      // Get the center region of the frame (where the finger would be)
      const centerX = Math.floor(canvas.width / 2)
      const centerY = Math.floor(canvas.height / 2)
      const regionSize = Math.min(80, Math.floor(canvas.width / 3))

      // Extract pixel data from the center region
      const imageData = context.getImageData(centerX - regionSize / 2, centerY - regionSize / 2, regionSize, regionSize)

      // Calculate average RGB values
      let totalR = 0,
        totalG = 0,
        totalB = 0
      const pixels = imageData.data.length / 4

      for (let i = 0; i < imageData.data.length; i += 4) {
        totalR += imageData.data[i]
        totalG += imageData.data[i + 1]
        totalB += imageData.data[i + 2]
      }

      const avgR = totalR / pixels
      const avgG = totalG / pixels
      const avgB = totalB / pixels

      // Pass the RGB data to the parent component
      onFrameData({ r: avgR, g: avgG, b: avgB })

      // Draw a rectangle to show the analyzed region
      context.strokeStyle = "red"
      context.lineWidth = 2
      context.strokeRect(centerX - regionSize / 2, centerY - regionSize / 2, regionSize, regionSize)

      // Draw PPG visualization
      const graphHeight = 50
      const graphY = canvas.height - graphHeight - 10

      context.fillStyle = "rgba(0, 0, 0, 0.5)"
      context.fillRect(0, graphY, canvas.width, graphHeight)

      // Draw red channel intensity as a line
      context.beginPath()
      context.strokeStyle = "red"
      context.lineWidth = 2
      context.moveTo(0, graphY + graphHeight - (avgR / 255) * graphHeight)
      context.lineTo(canvas.width, graphY + graphHeight - (avgR / 255) * graphHeight)
      context.stroke()

      // Continue processing frames
      frameProcessorRef.current = requestAnimationFrame(processFrame)
    }

    frameProcessorRef.current = requestAnimationFrame(processFrame)

    return () => {
      if (frameProcessorRef.current) {
        cancelAnimationFrame(frameProcessorRef.current)
        frameProcessorRef.current = null
      }
    }
  }, [isActive, isCameraReady, onFrameData])

  return (
    <div className="relative w-full max-w-[320px] aspect-[4/3] bg-black rounded-lg overflow-hidden">
      {!hasCamera ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
          <AlertCircle className="h-8 w-8 mb-2" />
          <p className="text-center">Camera access is required for glucose monitoring</p>
        </div>
      ) : !isActive ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
          <Camera className="h-8 w-8 mb-2" />
          <p className="text-center">Press "Start Monitoring" to activate the camera</p>
        </div>
      ) : null}

      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className={`w-full h-full object-cover ${!isActive ? "hidden" : ""}`}
      />

      <canvas ref={canvasRef} className={`absolute top-0 left-0 w-full h-full ${!isActive ? "hidden" : ""}`} />

      {torchSupported && manualTorchControl && isActive && (
        <Button
          variant="outline"
          size="sm"
          className="absolute top-2 right-2 bg-black/50 hover:bg-black/70"
          onClick={toggleTorch}
        >
          <Flashlight className={`h-4 w-4 ${torchActive ? "text-yellow-400" : "text-white"}`} />
          <span className="sr-only">{torchActive ? "Turn off flashlight" : "Turn on flashlight"}</span>
        </Button>
      )}

      {isActive && !torchSupported && (
        <div className="absolute bottom-2 left-2 right-2 bg-black/70 text-white text-xs p-1 rounded">
          Flashlight not available. Please ensure good lighting for accurate readings.
        </div>
      )}
    </div>
  )
}

