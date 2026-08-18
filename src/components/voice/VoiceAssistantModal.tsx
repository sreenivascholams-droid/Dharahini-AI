import React, { useState, useEffect, useRef } from "react";
import { useApp } from "../../context/AppContext";
import { Mic, MicOff, Volume2, VolumeX, Sparkles, X, Play, ArrowRight, CornerDownLeft } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const VoiceAssistantModal: React.FC = () => {
  const {
    isVoiceAssistantOpen,
    setIsVoiceAssistantOpen,
    isListening,
    setIsListening,
    isSpeaking,
    stopSpeaking,
    executeVoiceCommand,
    lastVoiceResult,
  } = useApp();

  const [inputQuery, setInputQuery] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcriptHistory, setTranscriptHistory] = useState<
    Array<{ type: "user" | "dharshini"; text: string; action?: string; timestamp: string }>
  >([
    {
      type: "dharshini",
      text: "Namaste! I am Dharshini, your Executive AI Assistant. You can speak to me or type commands like 'Call Rajesh', 'Create meeting tomorrow 11 AM', 'Create health insurance lead', or 'Show today's appointments'.",
      timestamp: "Just now",
    },
  ]);

  const recognitionRef = useRef<unknown>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [transcriptHistory, isProcessing]);

  // Web Speech Recognition setup
  useEffect(() => {
    const SpeechRecognition =
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown }).SpeechRecognition ||
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown }).webkitSpeechRecognition;

    if (SpeechRecognition) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const recog = new (SpeechRecognition as any)();
      recog.continuous = false;
      recog.interimResults = true;
      recog.lang = "en-IN";

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recog.onresult = (event: any) => {
        let currentTranscript = "";
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          currentTranscript += event.results[i][0].transcript;
        }
        setInputQuery(currentTranscript);
        if (event.results[0].isFinal) {
          handleSendCommand(currentTranscript);
        }
      };

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recog.onerror = (err: any) => {
        console.warn("Speech recognition error:", err);
        setIsListening(false);
      };

      recog.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recog;
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      // If browser doesn't support Web Speech, simulate listening with prompt suggestions
      setIsListening(!isListening);
      return;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recog = recognitionRef.current as any;
    if (isListening) {
      recog.stop();
      setIsListening(false);
    } else {
      stopSpeaking();
      try {
        recog.start();
        setIsListening(true);
      } catch (err) {
        console.warn(err);
        setIsListening(false);
      }
    }
  };

  const handleSendCommand = async (queryText?: string) => {
    const textToRun = (queryText || inputQuery).trim();
    if (!textToRun || isProcessing) return;

    // Add user message to log
    setTranscriptHistory((prev) => [
      ...prev,
      {
        type: "user",
        text: textToRun,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setInputQuery("");
    setIsProcessing(true);

    try {
      const result = await executeVoiceCommand(textToRun);
      setTranscriptHistory((prev) => [
        ...prev,
        {
          type: "dharshini",
          text: result.spokenResponse,
          action: result.actionType !== "none" ? result.actionType.replace("_", " ") : undefined,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } catch (err) {
      console.error(err);
      setTranscriptHistory((prev) => [
        ...prev,
        {
          type: "dharshini",
          text: "I experienced an issue processing that command, but I have recorded your intent.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsProcessing(false);
    }
  };

  const quickVoiceExamples = [
    "Hey Dharshini, Call Rajesh",
    "Hey Dharshini, Create meeting tomorrow 11 AM",
    "Hey Dharshini, Show today's appointments",
    "Hey Dharshini, Send WhatsApp reminder",
    "Hey Dharshini, Create health insurance lead",
    "Hey Dharshini, Open CRM dashboard",
  ];

  if (!isVoiceAssistantOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative flex flex-col w-full max-w-2xl h-[640px] max-h-[90vh] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
          id="dharshini-voice-assistant-modal"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border-b border-indigo-900/50">
            <div className="flex items-center space-x-3">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-rose-500 shadow-md">
                <Sparkles className="w-5 h-5 text-white" />
                {(isListening || isSpeaking) && (
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
                  </span>
                )}
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h2 className="font-semibold text-lg text-white">DHARSHINI AI</h2>
                  <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-indigo-500/30 text-indigo-200 border border-indigo-400/30">
                    Voice & Task Copilot
                  </span>
                </div>
                <p className="text-xs text-slate-300">
                  {isListening
                    ? "Listening... Speak your command"
                    : isSpeaking
                    ? "Speaking response..."
                    : "Wake command: 'Hey Dharshini'"}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {isSpeaking && (
                <button
                  onClick={stopSpeaking}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 transition-colors"
                  title="Mute Audio"
                >
                  <VolumeX className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => {
                  stopSpeaking();
                  setIsVoiceAssistantOpen(false);
                }}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 transition-colors"
                id="btn-close-voice-modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Interactive Voice Visualizer Waveform Bar */}
          <div className="bg-slate-950 px-6 py-4 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1 h-8">
                {[40, 70, 95, 60, 85, 45, 90, 65, 35, 75, 50, 80].map((height, i) => (
                  <motion.span
                    key={i}
                    animate={
                      isListening || isSpeaking
                        ? { height: [10, height, 15, height * 0.8, 10] }
                        : { height: 6 }
                    }
                    transition={{
                      repeat: Infinity,
                      duration: 1.2,
                      delay: i * 0.08,
                      ease: "easeInOut",
                    }}
                    className={`w-1 rounded-full ${
                      isListening
                        ? "bg-rose-500"
                        : isSpeaking
                        ? "bg-indigo-400"
                        : "bg-slate-700"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-mono text-slate-400">
                {isListening ? "RECORDING AUDIO (16kHz)" : isSpeaking ? "AUDIO PLAYBACK" : "VOICE READY"}
              </span>
            </div>

            <button
              onClick={toggleListening}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all shadow-md ${
                isListening
                  ? "bg-rose-600 hover:bg-rose-700 text-white animate-pulse"
                  : "bg-indigo-600 hover:bg-indigo-700 text-white"
              }`}
              id="btn-voice-mic-toggle"
            >
              {isListening ? (
                <>
                  <MicOff className="w-4 h-4" />
                  <span>STOP LISTENING</span>
                </>
              ) : (
                <>
                  <Mic className="w-4 h-4" />
                  <span>TAP TO SPEAK</span>
                </>
              )}
            </button>
          </div>

          {/* Conversation Transcript Stream */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-50">
            {transcriptHistory.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex flex-col ${item.type === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                    item.type === "user"
                      ? "bg-indigo-600 text-white rounded-br-none"
                      : "bg-white text-slate-800 border border-slate-200/80 rounded-bl-none"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{item.text}</p>
                  {item.action && (
                    <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center space-x-2">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                        ✓ Action: {item.action}
                      </span>
                    </div>
                  )}
                </div>
                <span className="text-[11px] text-slate-400 mt-1 px-1">{item.timestamp}</span>
              </motion.div>
            ))}

            {isProcessing && (
              <div className="flex items-center space-x-2 text-slate-500 text-xs py-2">
                <Sparkles className="w-4 h-4 animate-spin text-indigo-600" />
                <span>Dharshini is processing action...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Voice Command Chips */}
          <div className="px-6 py-2.5 bg-white border-t border-slate-100 overflow-x-auto whitespace-nowrap scrollbar-none">
            <p className="text-[11px] font-medium text-slate-400 mb-1.5 uppercase tracking-wider">
              Voice Wake Examples
            </p>
            <div className="flex items-center space-x-2">
              {quickVoiceExamples.map((ex, i) => (
                <button
                  key={i}
                  onClick={() => handleSendCommand(ex)}
                  className="px-3 py-1 text-xs bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 rounded-lg border border-slate-200 transition-colors flex-shrink-0"
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>

          {/* Text Input / Mic Footer */}
          <div className="p-4 bg-white border-t border-slate-200">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendCommand();
              }}
              className="flex items-center space-x-2"
            >
              <button
                type="button"
                onClick={toggleListening}
                className={`p-3 rounded-xl transition-all ${
                  isListening
                    ? "bg-rose-500 text-white shadow-lg shadow-rose-500/30 ring-4 ring-rose-100"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                }`}
                title="Toggle Microphone"
              >
                {isListening ? <Mic className="w-5 h-5 animate-pulse" /> : <Mic className="w-5 h-5" />}
              </button>

              <input
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder="Type or speak e.g. 'Hey Dharshini, create health insurance lead'..."
                className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-slate-50/50"
                id="voice-command-input"
              />

              <button
                type="submit"
                disabled={!inputQuery.trim() || isProcessing}
                className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-sm font-medium transition-colors flex items-center space-x-1.5"
                id="btn-send-voice-command"
              >
                <span>Execute</span>
                <CornerDownLeft className="w-4 h-4" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
