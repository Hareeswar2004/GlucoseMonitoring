"use client"

import { useRef, useEffect, useState } from "react"
import { Camera, AlertCircle } from "lucide-react"

interface CameraViewProps {
  isActive: boolean
  onFrameData: (data: { r: number; g: number; b: number }) => void
}

export default function CameraView({ isActive, onFrameData }: CameraViewProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const [hasCamera, setHasCamera] = useState(true)
  const [isCameraReady, setIsCameraReady] = useState(false)
  const frameProcessorRef = useRef<number | null>(null)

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
            // Note: torch/flashlight control is not standardized and may not work on all devices
          },
        }

        const stream = await navigator.mediaDevices.getUserMedia(constraints)
        streamRef.current = stream

        if (videoRef.current) {
          videoRef.current.srcObject = stream
          setIsCameraReady(true)
          setHasCamera(true)
        }

        // Try to turn on flashlight if available
        // Note: This is experimental and not supported in all browsers
        try {
          const track = stream.getVideoTracks()[0]
          const capabilities = track.getCapabilities()

          // Check if torch is supported
          if (capabilities.torch) {
            await track.applyConstraints({
              advanced: [{ torch: true }],
            })
          }
        } catch (flashError) {
          console.log("Flashlight not supported or not accessible", flashError)
        }
      } catch (err) {
        console.error("Error accessing camera:", err)
        setHasCamera(false)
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
  }, [isActive])

  // Clean up camera resources when component unmounts
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
        streamRef.current = null
      }
    }
  }, [])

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
      const regionSize = Math.min(50, Math.floor(canvas.width / 4))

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
    </div>
  )
}

