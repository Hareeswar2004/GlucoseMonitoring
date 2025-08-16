import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function AboutPage() {
  return (
    <main className="container py-10">
      <div className="flex flex-col space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">About GlucoSense AI</h1>
          <p className="text-muted-foreground">Learn how our non-invasive glucose monitoring technology works</p>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="technology">Technology</TabsTrigger>
            <TabsTrigger value="challenges">Challenges</TabsTrigger>
            <TabsTrigger value="future">Future</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Concept Overview</h2>
                <p className="text-muted-foreground">
                  A user places their finger on the camera and flash of a mobile phone or laptop, allowing the device to
                  capture blood flow and tissue characteristics. The system then analyzes the optical response to
                  estimate blood glucose levels.
                </p>
                <p className="text-muted-foreground">
                  This non-invasive approach eliminates the need for traditional finger pricks and test strips, making
                  glucose monitoring more accessible, painless, and convenient for everyone.
                </p>
              </div>
              <div className="rounded-lg overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80"
                  alt="Glucose monitoring concept"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="rounded-full bg-primary/10 p-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-6 w-6 text-primary"
                      >
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold">Non-Invasive</h3>
                    <p className="text-muted-foreground">
                      No needles, no blood samples, no pain - just place your finger on your smartphone camera.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="rounded-full bg-primary/10 p-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-6 w-6 text-primary"
                      >
                        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                        <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                        <line x1="12" y1="22.08" x2="12" y2="12"></line>
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold">AI-Powered</h3>
                    <p className="text-muted-foreground">
                      Advanced machine learning algorithms analyze optical signals to estimate glucose levels.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="rounded-full bg-primary/10 p-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-6 w-6 text-primary"
                      >
                        <path d="M12 20h9"></path>
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold">Convenient</h3>
                    <p className="text-muted-foreground">
                      Monitor your glucose levels anytime, anywhere using just your smartphone.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="technology" className="space-y-6 py-4">
            <h2 className="text-2xl font-bold">Working Principle</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="rounded-full bg-primary/10 p-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-primary"
                      >
                        <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path>
                        <circle cx="12" cy="13" r="3"></circle>
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold">Photoplethysmography (PPG)</h3>
                  </div>
                  <ul className="space-y-2 list-disc pl-6 text-muted-foreground">
                    <li>
                      The phone's camera and flash act as a PPG sensor, detecting blood volume changes in the
                      microvascular tissue.
                    </li>
                    <li>
                      The flash emits light, which penetrates the skin, and the camera captures the reflected or
                      transmitted light intensity.
                    </li>
                    <li>
                      Changes in blood volume affect the amount of light absorbed, creating a waveform that can be
                      analyzed.
                    </li>
                  </ul>
                  <div className="rounded-lg overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&h=300&q=80"
                      alt="PPG technology"
                      className="w-full h-48 object-cover"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="rounded-full bg-primary/10 p-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-primary"
                      >
                        <path d="M12 2a10 10 0 1 0 10 10H12V2z"></path>
                        <path d="M21.17 8H12V2.83c3.9 1.14 7.09 4.33 8.24 8.24"></path>
                        <path d="M3.95 19.05a10 10 0 0 1 0-14.1"></path>
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold">Near-Infrared (NIR) Spectroscopy</h3>
                  </div>
                  <ul className="space-y-2 list-disc pl-6 text-muted-foreground">
                    <li>
                      Some modern phone cameras can detect NIR light, which interacts with glucose molecules in the
                      blood.
                    </li>
                    <li>Specific wavelength absorption patterns can be analyzed to estimate glucose levels.</li>
                    <li>This technology enhances the accuracy of traditional PPG measurements.</li>
                  </ul>
                  <div className="rounded-lg overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1581093458791-9d15482442f5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&h=300&q=80"
                      alt="NIR spectroscopy"
                      className="w-full h-48 object-cover"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="rounded-full bg-primary/10 p-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-primary"
                      >
                        <path d="M12 2a10 10 0 1 0 10 10 4 4 0 1 1-4 4v-4h-6a4 4 0 0 1 0-8h1"></path>
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold">AI & Machine Learning Analysis</h3>
                  </div>
                  <ul className="space-y-2 list-disc pl-6 text-muted-foreground">
                    <li>
                      A deep learning model trained on large datasets of glucose readings and corresponding optical
                      signals refines the accuracy.
                    </li>
                    <li>Personalization based on user history improves precision over time.</li>
                    <li>Advanced signal processing techniques filter out noise and extract meaningful features.</li>
                  </ul>
                  <div className="rounded-lg overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1677442135136-760c813dce9a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&h=300&q=80"
                      alt="AI analysis"
                      className="w-full h-48 object-cover"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="rounded-full bg-primary/10 p-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-primary"
                      >
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold">Data Processing & Calibration</h3>
                  </div>
                  <ul className="space-y-2 list-disc pl-6 text-muted-foreground">
                    <li>
                      The system calibrates readings using a baseline glucose value from an external source (e.g.,
                      occasional traditional glucometer readings).
                    </li>
                    <li>Factors like skin tone, temperature, and lighting conditions are considered for accuracy.</li>
                    <li>Advanced algorithms compensate for individual physiological differences.</li>
                  </ul>
                  <div className="rounded-lg overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&h=300&q=80"
                      alt="Data processing"
                      className="w-full h-48 object-cover"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="challenges" className="space-y-6 py-4">
            <h2 className="text-2xl font-bold">Challenges & Limitations</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-xl font-bold">Accuracy Issues</h3>
                <ul className="space-y-2 list-disc pl-6 text-muted-foreground">
                  <li>PPG-based glucose monitoring is still experimental and less precise than traditional methods.</li>
                  <li>
                    Variability in skin properties, pressure applied to the camera, and ambient light can affect
                    results.
                  </li>
                  <li>Individual physiological differences can impact measurement accuracy.</li>
                </ul>

                <h3 className="text-xl font-bold mt-6">Calibration Requirement</h3>
                <ul className="space-y-2 list-disc pl-6 text-muted-foreground">
                  <li>Periodic traditional glucose readings may be needed to fine-tune the model.</li>
                  <li>Initial setup may require multiple calibration points for accuracy.</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold">Regulatory Approval</h3>
                <ul className="space-y-2 list-disc pl-6 text-muted-foreground">
                  <li>Medical-grade accuracy is required for FDA or CE certification before clinical use.</li>
                  <li>Extensive clinical trials are necessary to validate the technology.</li>
                </ul>

                <h3 className="text-xl font-bold mt-6">Technical Limitations</h3>
                <ul className="space-y-2 list-disc pl-6 text-muted-foreground">
                  <li>Camera and flash quality vary between devices, affecting measurement consistency.</li>
                  <li>Battery consumption can be high during monitoring sessions.</li>
                  <li>Processing power requirements may limit performance on older devices.</li>
                </ul>
              </div>
            </div>

            <div className="bg-muted p-6 rounded-lg mt-4">
              <h3 className="text-xl font-bold mb-3">Important Disclaimer</h3>
              <p className="text-muted-foreground">
                GlucoSense AI is currently a research and development project. The technology is not yet FDA-approved
                for medical diagnosis or treatment decisions. Always consult with healthcare professionals and use
                traditional glucose monitoring methods for medical purposes. Our system should be considered
                supplementary to, not a replacement for, established medical devices.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="future" className="space-y-6 py-4">
            <h2 className="text-2xl font-bold">Future Developments</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="rounded-full bg-primary/10 p-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-6 w-6 text-primary"
                      >
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path>
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold">Enhanced Accuracy</h3>
                    <p className="text-muted-foreground">
                      Ongoing research aims to improve measurement precision through advanced algorithms and
                      multi-spectral analysis.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="rounded-full bg-primary/10 p-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-6 w-6 text-primary"
                      >
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                        <circle cx="9" cy="7" r="4"></circle>
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold">Integration with Healthcare</h3>
                    <p className="text-muted-foreground">
                      Future versions will seamlessly connect with healthcare providers and electronic health records.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="rounded-full bg-primary/10 p-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-6 w-6 text-primary"
                      >
                        <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold">Continuous Monitoring</h3>
                    <p className="text-muted-foreground">
                      Development of wearable accessories that enable continuous, passive glucose monitoring throughout
                      the day.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="mt-6">
              <h3 className="text-xl font-bold mb-3">Research Partnerships</h3>
              <p className="text-muted-foreground mb-4">
                We're actively collaborating with leading research institutions and healthcare organizations to advance
                non-invasive glucose monitoring technology. Our goal is to achieve medical-grade accuracy and obtain
                regulatory approval for clinical use.
              </p>

              <div className="rounded-lg overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&h=400&q=80"
                  alt="Research lab"
                  className="w-full h-64 object-cover"
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}

