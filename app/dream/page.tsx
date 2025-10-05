"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { UrlBuilder } from "@bytescale/sdk";
import { UploadWidgetConfig } from "@bytescale/upload-widget";
import { UploadDropzone } from "@bytescale/upload-widget-react";
import { CompareSlider } from "../../components/CompareSlider";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import LoadingDots from "../../components/LoadingDots";
import ResizablePanel from "../../components/ResizablePanel";
import Toggle from "../../components/Toggle";
import ProgressIndicator from "../../components/ProgressIndicator";
import ErrorHandler from "../../components/ErrorHandler";
import ImageZoom from "../../components/ImageZoom";
import SocialShare from "../../components/SocialShare";
import HistoryPanel, { saveToHistory } from "../../components/HistoryPanel";
import appendNewToName from "../../utils/appendNewToName";
import downloadPhoto from "../../utils/downloadPhoto";
import DropDown from "../../components/DropDown";
import { roomType, rooms, themeType, themes } from "../../utils/dropdownTypes";
import { trackRoomGeneration, trackInteraction, trackError, measurePerformance } from "../../utils/analytics";

const options: UploadWidgetConfig = {
  apiKey: !!process.env.NEXT_PUBLIC_UPLOAD_API_KEY
      ? process.env.NEXT_PUBLIC_UPLOAD_API_KEY
      : "free",
  maxFileCount: 1,
  mimeTypes: ["image/jpeg", "image/png", "image/jpg"],
  editor: { images: { crop: false } },
  styles: {
    colors: {
      primary: "#2563EB", // Primary buttons & links
      error: "#d23f4d", // Error messages
      shade100: "#fff", // Standard text
      shade200: "#fffe", // Secondary button text
      shade300: "#fffd", // Secondary button text (hover)
      shade400: "#fffc", // Welcome text
      shade500: "#fff9", // Modal close button
      shade600: "#fff7", // Border
      shade700: "#fff2", // Progress indicator background
      shade800: "#fff1", // File item background
      shade900: "#ffff", // Various (draggable crop buttons, etc.)
    },
  },
};

export default function DreamPage() {
  const [originalPhoto, setOriginalPhoto] = useState<string | null>(null);
  const [restoredImage, setRestoredImage] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [restoredLoaded, setRestoredLoaded] = useState<boolean>(false);
  const [sideBySide, setSideBySide] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState<string | null>(null);
  const [theme, setTheme] = useState<themeType>("Modern");
  const [room, setRoom] = useState<roomType>("Living Room");
  const [processingStep, setProcessingStep] = useState<number>(0);
  const [estimatedTime, setEstimatedTime] = useState<number>(0);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [showSocialShare, setShowSocialShare] = useState<boolean>(false);

  const processingSteps = [
    "Uploading",
    "Analyzing", 
    "Processing",
    "Generating",
    "Finalizing"
  ];

  const UploadDropZone = () => (
    <UploadDropzone
      options={options}
      onUpdate={({ uploadedFiles }) => {
        if (uploadedFiles.length !== 0) {
          const image = uploadedFiles[0];
          const imageName = image.originalFile.originalFileName;
          const imageUrl = UrlBuilder.url({
            accountId: image.accountId,
            filePath: image.filePath,
            options: {
              transformation: "preset",
              transformationPreset: "thumbnail"
            }
          });
          setPhotoName(imageName);
          setOriginalPhoto(imageUrl);
          generatePhoto(imageUrl);
        }
      }}
      width="670px"
      height="250px"
    />
  );

  async function generatePhoto(fileUrl: string) {
    const startTime = Date.now();
    trackInteraction('generate_button', 'click');
    
    await new Promise((resolve) => setTimeout(resolve, 200));
    setLoading(true);
    setError(null);
    setProcessingStep(0);
    setEstimatedTime(30);

    // Simulate processing steps with progress
    const stepDurations = [2000, 3000, 15000, 8000, 2000]; // milliseconds for each step
    let totalTime = stepDurations.reduce((sum, time) => sum + time, 0);
    
    for (let i = 0; i < processingSteps.length - 1; i++) {
      setProcessingStep(i);
      setEstimatedTime(Math.round((totalTime - stepDurations.slice(0, i + 1).reduce((sum, time) => sum + time, 0)) / 1000));
      await new Promise(resolve => setTimeout(resolve, stepDurations[i]));
    }
    
    setProcessingStep(processingSteps.length - 1);
    
    try {
      const res = await fetch("/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ imageUrl: fileUrl, theme, room }),
      });

      let newPhoto = await res.json();
      if (res.status !== 200) {
        setError(newPhoto);
      } else {
        const processingTime = Date.now() - startTime;
        setRestoredImage(newPhoto[1]);
        // Save to history
        saveToHistory(fileUrl, newPhoto[1], room, theme);
        // Track successful generation
        trackRoomGeneration(room, theme, processingTime);
      }
    } catch (err) {
      const errorMessage = 'Network error: Please check your connection and try again.';
      setError(errorMessage);
      trackError(errorMessage, 'room_generation');
    }
    
    setTimeout(() => {
      setLoading(false);
      setProcessingStep(0);
    }, 1300);
  }

  return (
    <div className="flex max-w-6xl mx-auto flex-col items-center justify-center py-2 min-h-screen">
      <Header />
      <main className="flex flex-1 w-full flex-col items-center justify-center text-center px-4 mt-4 sm:mb-0 mb-8">
        <h1 
          className="mx-auto max-w-4xl font-display text-4xl font-bold tracking-normal text-slate-100 sm:text-6xl mb-5"
          role="heading"
          aria-level={1}
        >
          Generate your <span className="text-blue-600">dream</span> room
        </h1>
        <ResizablePanel>
          <AnimatePresence mode="wait">
            <motion.div className="flex justify-between items-center w-full flex-col mt-4">
              {!restoredImage && (
                <>
                  <div className="space-y-4 w-full max-w-sm">
                    <div className="flex mt-3 items-center space-x-3">
                      <Image
                        src="/number-1-white.svg"
                        width={30}
                        height={30}
                        alt="Step 1"
                      />
                      <p className="text-left font-medium" id="theme-label">
                        Choose your room theme.
                      </p>
                    </div>
                    <DropDown
                      theme={theme}
                      setTheme={(newTheme) => {
                        setTheme(newTheme as typeof theme);
                        trackInteraction('theme_selector', 'change');
                      }}
                      themes={themes}
                      aria-labelledby="theme-label"
                    />
                  </div>
                  <div className="space-y-4 w-full max-w-sm">
                    <div className="flex mt-10 items-center space-x-3">
                      <Image
                        src="/number-2-white.svg"
                        width={30}
                        height={30}
                        alt="Step 2"
                      />
                      <p className="text-left font-medium" id="room-label">
                        Choose your room type.
                      </p>
                    </div>
                    <DropDown
                      theme={room}
                      setTheme={(newRoom) => {
                        setRoom(newRoom as typeof room);
                        trackInteraction('room_selector', 'change');
                      }}
                      themes={rooms}
                      aria-labelledby="room-label"
                    />
                  </div>
                  <div className="mt-4 w-full max-w-sm">
                    <div className="flex mt-6 w-96 items-center space-x-3">
                      <Image
                        src="/number-3-white.svg"
                        width={30}
                        height={30}
                        alt="Step 3"
                      />
                      <p className="text-left font-medium" id="upload-label">
                        Upload a picture of your room.
                      </p>
                    </div>
                  </div>
                </>
              )}
              {restoredImage && (
                <div>
                  Here's your remodeled <b>{room.toLowerCase()}</b> in the{" "}
                  <b>{theme.toLowerCase()}</b> theme!{" "}
                </div>
              )}
              <div
                className={`${
                  restoredLoaded ? "visible mt-6 -ml-8" : "invisible"
                }`}
              >
                <Toggle
                  className={`${restoredLoaded ? "visible mb-6" : "invisible"}`}
                  sideBySide={sideBySide}
                  setSideBySide={(newVal) => setSideBySide(newVal)}
                />
              </div>
              {restoredLoaded && sideBySide && (
                <CompareSlider
                  original={originalPhoto!}
                  restored={restoredImage!}
                />
              )}
              {!originalPhoto && <UploadDropZone />}
              {originalPhoto && !restoredImage && (
                <Image
                  alt="original photo"
                  src={originalPhoto}
                  className="rounded-2xl h-96"
                  width={475}
                  height={475}
                />
              )}
              {restoredImage && originalPhoto && !sideBySide && (
                <div className="flex sm:space-x-4 sm:flex-row flex-col">
                  <div>
                    <h2 className="mb-1 font-medium text-lg">Original Room</h2>
                    <Image
                      alt="original photo"
                      src={originalPhoto}
                      className="rounded-2xl relative w-full h-96"
                      width={475}
                      height={475}
                    />
                  </div>
                  <div className="sm:mt-0 mt-8">
                    <h2 className="mb-1 font-medium text-lg">Generated Room</h2>
                    <a href={restoredImage} target="_blank" rel="noreferrer">
                      <Image
                        alt="restored photo"
                        src={restoredImage}
                        className="rounded-2xl relative sm:mt-0 mt-2 cursor-zoom-in w-full h-96"
                        width={475}
                        height={475}
                        onLoadingComplete={() => setRestoredLoaded(true)}
                      />
                    </a>
                  </div>
                </div>
              )}
              {loading && (
                <div className="mt-8 w-full max-w-md">
                  <ProgressIndicator
                    currentStep={processingStep}
                    totalSteps={processingSteps.length}
                    stepLabels={processingSteps}
                    estimatedTime={estimatedTime}
                  />
                </div>
              )}
              <ErrorHandler
                error={error}
                onRetry={() => originalPhoto && generatePhoto(originalPhoto)}
                onDismiss={() => setError(null)}
                className="mt-8 max-w-md mx-auto"
              />
              <div className="flex flex-wrap gap-2 justify-center mt-8">
                <button
                  onClick={() => {
                    setShowHistory(true);
                    trackInteraction('history_button', 'click');
                  }}
                  className="bg-gray-600 rounded-full text-white font-medium px-4 py-2 hover:bg-gray-700 transition flex items-center space-x-2 focus:outline-none focus:ring-4 focus:ring-gray-300"
                  aria-label="View generation history"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>History</span>
                </button>
                
                {originalPhoto && !loading && (
                  <button
                    onClick={() => {
                      setOriginalPhoto(null);
                      setRestoredImage(null);
                      setRestoredLoaded(false);
                      setError(null);
                      trackInteraction('new_room_button', 'click');
                    }}
                    className="bg-blue-500 rounded-full text-white font-medium px-4 py-2 hover:bg-blue-500/80 transition focus:outline-none focus:ring-4 focus:ring-blue-300"
                    aria-label="Start new room generation"
                  >
                    Generate New Room
                  </button>
                )}
                
                {restoredLoaded && (
                  <>
                    <button
                      onClick={() => {
                        downloadPhoto(
                          restoredImage!,
                          appendNewToName(photoName!)
                        );
                        trackInteraction('download_button', 'click');
                      }}
                      className="bg-white rounded-full text-black border font-medium px-4 py-2 hover:bg-gray-100 transition focus:outline-none focus:ring-4 focus:ring-gray-300"
                      aria-label="Download generated room image"
                    >
                      Download Generated Room
                    </button>
                    <button
                      onClick={() => {
                        setShowSocialShare(!showSocialShare);
                        trackInteraction('share_button', 'click');
                      }}
                      className="bg-green-600 rounded-full text-white font-medium px-4 py-2 hover:bg-green-700 transition flex items-center space-x-2 focus:outline-none focus:ring-4 focus:ring-green-300"
                      aria-label="Share generated room on social media"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                      </svg>
                      <span>Share</span>
                    </button>
                  </>
                )}
              </div>
              
              {showSocialShare && restoredImage && (
                <SocialShare
                  imageUrl={restoredImage}
                  roomType={room}
                  theme={theme}
                  className="mt-6 max-w-md mx-auto"
                />
              )}
            </motion.div>
          </AnimatePresence>
        </ResizablePanel>
      </main>
      <Footer />
      
      {/* History Panel */}
      <HistoryPanel
        isOpen={showHistory}
        onClose={() => setShowHistory(false)}
        onSelectHistory={(historyItem) => {
          setOriginalPhoto(historyItem.originalImage);
          setRestoredImage(historyItem.generatedImage);
          setRoom(historyItem.roomType as roomType);
          setTheme(historyItem.theme as themeType);
          setRestoredLoaded(true);
          setShowHistory(false);
        }}
      />
    </div>
  );
}
