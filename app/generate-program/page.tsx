"use client";

import { vapi } from "@/lib/vapi";
import { sendToGemini } from "@/lib/gemini";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useCallback } from "react";

const GenerateProgramPage = () => {
  const [callActive, setCallActive] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [messages, setMessages] = useState<any[]>([]);
  const [callEnded, setCallEnded] = useState(false);
  const [currentCallId, setCurrentCallId] = useState<string | null>(null);
  const [redirecting, setRedirecting] = useState(false); // new state for post-call summarization

  const { user } = useUser();
  const router = useRouter();

  const messageContainerRef = useRef<HTMLDivElement>(null);
  const callIdRef = useRef<string | null>(null);

  // SOLUTION to get rid of "Meeting has ended" error
  useEffect(() => {
    const originalError = console.error;
    // override console.error to ignore "Meeting has ended" errors
    console.error = function (msg, ...args) {
      if (
        msg &&
        (msg.includes("Meeting has ended") ||
          (args[0] && args[0].toString().includes("Meeting has ended")))
      ) {
        console.log("Ignoring known error: Meeting has ended");
        return; // don't pass to original handler
      }

      // pass all other errors to the original handler
      return originalError.call(console, msg, ...args);
    };

    // restore original handler on unmount
    return () => {
      console.error = originalError;
    };
  }, []);

  // auto-scroll messages
  useEffect(() => {
    if (messageContainerRef.current) {
      messageContainerRef.current.scrollTop = messageContainerRef.current.scrollHeight;
    }
  }, [messages]);

  // stable callbacks to satisfy exhaustive-deps
  const handleCallStart = useCallback(() => {
      console.log("Call started");
      setConnecting(false);
      setCallActive(true);
      setCallEnded(false);
    }, []);

  const handleCallEnd = useCallback(async () => {
      setCallActive(false);
      setConnecting(false);
      setIsSpeaking(false);
      setCallEnded(true);
      setRedirecting(true);

      const callIdToUse = callIdRef.current || currentCallId;

      if (callIdToUse) {
        const fetchCallDataWithRetry = async (callId: string, maxRetries = 10, delay = 2000) => {
          for (let attempt = 1; attempt <= maxRetries; attempt++) {
            const response = await fetch(`https://api.vapi.ai/call/${callId}`, {
              method: "GET",
              headers: {
                "Authorization": `Bearer ${process.env.NEXT_PUBLIC_VAPI_PRIVATE_API_KEY}`,
                "Content-Type": "application/json"
              }
            });

            if (response.ok) {
              const data = await response.json();

              if (data.analysis?.structuredData) {
                localStorage.setItem('fitnessProgram', JSON.stringify({
                  data: data.analysis.structuredData,
                  analysis: data.analysis,
                  timestamp: new Date().toISOString(),
                  userId: user?.id,
                  callId: callIdToUse
                }));

                if (!user?.id) {
                  console.error('[GenerateProgram] Missing user.id – aborting plan save. User must be signed in before generating a plan.');
                } else {
                  await sendToGemini(data.analysis.structuredData, user.id);
                  // summarization finished -> now navigate
                  router.push("/profile");
                }
                
                return { success: true, data: data.analysis.structuredData };
              }
              
              if (attempt < maxRetries) {
                await new Promise(resolve => setTimeout(resolve, delay));
              }
            }
          }
          return { success: false, data: null };
        };

        await fetchCallDataWithRetry(callIdToUse);
      }

      setCurrentCallId(null);
      callIdRef.current = null;
      setRedirecting(false);
    }, [currentCallId, router, user?.id]);

  const handleSpeechStart = useCallback(() => {
      console.log("AI started Speaking");
      setIsSpeaking(true);
    }, []);

  const handleSpeechEnd = useCallback(() => {
      console.log("AI stopped Speaking");
      setIsSpeaking(false);
    }, []);

  const handleMessage = useCallback((message: any) => {
      if (message.type === "transcript" && message.transcriptType === "final") {
        const newMessage = { content: message.transcript, role: message.role };
        setMessages((prev) => [...prev, newMessage]);
      }
    }, []);

  const handleError = useCallback((error: any) => {
      console.log("Vapi Error", error);
      setConnecting(false);
      setCallActive(false);
    }, []);

  // setup event listeners for vapi
  useEffect(() => {
    

    vapi
      .on("call-start", handleCallStart)
      .on("call-end", handleCallEnd)
      .on("speech-start", handleSpeechStart)
      .on("speech-end", handleSpeechEnd)
      .on("message", handleMessage)
      .on("error", handleError);

    // cleanup event listeners on unmount
    return () => {
      vapi
        .off("call-start", handleCallStart)
        .off("call-end", handleCallEnd)
        .off("speech-start", handleSpeechStart)
        .off("speech-end", handleSpeechEnd)
        .off("message", handleMessage)
        .off("error", handleError);
    };
  }, [handleCallStart, handleCallEnd, handleSpeechStart, handleSpeechEnd, handleMessage, handleError]);

  const toggleCall = async () => {
    if (callActive) {
      vapi.stop();
    } else {
      try {
        setConnecting(true);
        setMessages([]);
        setCallEnded(false);
        setCurrentCallId(null);

        const fullName = user?.firstName
          ? `${user.firstName} ${user.lastName || ""}`.trim()
          : "There";

        const call = await vapi.start(process.env.NEXT_PUBLIC_VAPI_WORKFLOW_ID!, {
          variableValues: {
            full_name: fullName,
            user_id: user?.id,
          },
        });

        if (call?.id) {
          setCurrentCallId(call.id);
          callIdRef.current = call.id;
        }
      } catch (error) {
        console.log("Failed to start call", error);
        setConnecting(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden pb-10 pt-28 relative">
      {/* subtle background grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.5) 1px, transparent 0)',
            backgroundSize: '18px 18px'
          }}
        />
      </div>
      {/* cyberpunk accent lines */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {/* diagonal lines */}
        <div className="absolute -top-24 -left-52 w-[900px] h-[900px] rotate-[15deg] opacity-[0.08]">
          <div className="w-full h-full bg-[repeating-linear-gradient(135deg,transparent_0,transparent_16px,rgba(99,102,241,0.25)_16px,rgba(236,72,153,0.25)_17px)]" />
        </div>
        <div className="absolute top-64 -right-72 w-[1100px] h-[1100px] -rotate-6 opacity-[0.05]">
          <div className="w-full h-full bg-[repeating-linear-gradient(115deg,transparent_0,transparent_22px,rgba(236,72,153,0.18)_22px,rgba(99,102,241,0.18)_23px)]" />
        </div>
        {/* vertical rails */}
        <div className="hidden md:block absolute left-1/5 top-0 h-full w-px bg-gradient-to-b from-transparent via-indigo-500/20 to-transparent" />
        <div className="hidden md:block absolute left-2/5 top-0 h-full w-px bg-gradient-to-b from-transparent via-fuchsia-500/15 to-transparent" />
        <div className="hidden md:block absolute right-1/4 top-0 h-full w-px bg-gradient-to-b from-transparent via-indigo-400/15 to-transparent" />
  {/* moving scan line removed */}
        {/* corner frame lines */}
        <div className="absolute top-0 left-0 w-60 h-60">
          <div className="absolute top-8 left-8 h-px w-44 bg-gradient-to-r from-indigo-400/0 via-indigo-400/60 to-indigo-400/0" />
          <div className="absolute top-8 left-8 w-px h-44 bg-gradient-to-b from-indigo-400/0 via-indigo-400/60 to-indigo-400/0" />
          <div className="absolute top-24 left-8 h-px w-32 bg-gradient-to-r from-fuchsia-400/0 via-fuchsia-400/50 to-fuchsia-400/0" />
        </div>
        <div className="absolute bottom-0 right-0 w-72 h-72">
          <div className="absolute bottom-12 right-12 h-px w-56 bg-gradient-to-l from-fuchsia-500/0 via-fuchsia-500/60 to-fuchsia-500/0" />
          <div className="absolute bottom-12 right-12 w-px h-56 bg-gradient-to-t from-fuchsia-500/0 via-fuchsia-500/60 to-fuchsia-500/0" />
          <div className="absolute bottom-32 right-12 h-px w-40 bg-gradient-to-l from-indigo-400/0 via-indigo-400/50 to-indigo-400/0" />
        </div>
        {/* repositioned glow orbs (away from center button) */}
        <div className="absolute top-[-140px] left-[-60px] w-[480px] h-[480px] bg-fuchsia-500/10 blur-3xl rounded-full" />
        <div className="absolute top-[20%] right-[-180px] w-[560px] h-[560px] bg-indigo-500/10 blur-3xl rounded-full" />
        <div className="absolute bottom-[25%] left-[-200px] w-[520px] h-[520px] bg-violet-500/8 blur-3xl rounded-full" />
      </div>
      <div className="container mx-auto px-6 h-full max-w-6xl relative z-10">
        {/* Title */}
        <div className="mb-16">
          <h1 className="text-[3rem] md:text-[3.75rem] leading-[1.05] font-light tracking-tight text-white">
            <span className="block font-light drop-shadow-[0_0_6px_rgba(255,255,255,0.35)]">Generate Your</span>
            <span className="block font-semibold drop-shadow-[0_0_6px_rgba(255,255,255,0.45)]">Fitness Program</span>
          </h1>
          <p className="text-gray-300 mt-4 text-lg font-light max-w-3xl">
            Have a voice conversation with our AI assistant to create your personalized plan.
          </p>
        </div>

        {/* VIDEO CALL AREA */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
          {/* AI ASSISTANT CARD */}
          <div className="bg-neutral-950/70 border border-neutral-900 rounded-none overflow-hidden relative shadow-[0_0_0_1px_#111]">
            <div className="aspect-video flex flex-col items-center justify-center p-10 relative">
              {/* AI VOICE ANIMATION */}
              <div
                className={`absolute inset-0 ${
                  isSpeaking ? 'opacity-20' : 'opacity-0'
                } transition-opacity duration-300`}
              >
                <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 flex justify-center items-center h-24">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className={`mx-1 h-20 w-1 bg-white/90 transition-all duration-300 ${
                        isSpeaking ? 'animate-pulse' : ''
                      }`}
                      style={{
                        animationDelay: `${i * 0.1}s`,
                        height: isSpeaking ? `${Math.random() * 60 + 20}%` : '6%'
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* AI IMAGE */}
              <div className="relative size-32 mb-6">
                <div
                  className={`absolute inset-0 bg-white opacity-10 rounded-full blur-lg ${
                    isSpeaking ? 'animate-pulse' : ''
                  }`}
                />

                <div className="relative w-full h-full rounded-full bg-neutral-900 flex items-center justify-center border border-neutral-700 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-neutral-900/40" />
                  <img
                    src="/ai-avatar.png"
                    alt="AI Assistant"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <h2 className="text-xl font-medium text-white">CodeFlex AI</h2>
              <p className="text-sm text-gray-400 mt-2 font-light">Fitness & Diet Coach</p>

              <div
                className={`mt-6 flex items-center gap-3 px-5 py-2 bg-neutral-900 border ${
                  isSpeaking ? 'border-white' : 'border-neutral-700'
                } transition-colors duration-300`}
              >
                <div
                  className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                    isSpeaking ? 'bg-white animate-pulse' : 'bg-neutral-500'
                  }`}
                />
                <span className="text-xs text-gray-300 font-light tracking-wide">
                  {isSpeaking
                    ? 'Speaking...'
                    : callActive
                      ? 'Listening...'
            : redirecting
              ? 'Redirecting to profile...'
                        : 'Waiting...'}
                </span>
              </div>
            </div>
          </div>

          {/* USER CARD */}
          <div className="bg-neutral-950/70 border border-neutral-900 rounded-none overflow-hidden relative shadow-[0_0_0_1px_#111]">
            <div className="aspect-video flex flex-col items-center justify-center p-10 relative">
              <div className="relative size-32 mb-6">
                <img
                  src={user?.imageUrl}
                  alt="User"
                  className="size-full object-cover rounded-full border border-neutral-700"
                />
              </div>
              <h2 className="text-xl font-medium text-white">You</h2>
              <p className="text-sm text-gray-400 mt-2 font-light">
                {user ? (user.firstName + ' ' + (user.lastName || '')).trim() : 'Guest'}
              </p>
              <div className="mt-6 flex items-center gap-3 px-5 py-2 bg-emerald-400/10 border border-emerald-400/30 shadow-[0_0_0_1px_rgba(16,185,129,0.25)]">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_2px_rgba(16,185,129,0.55)]" />
                <span className="text-xs font-light tracking-wide text-emerald-300/90">Ready</span>
              </div>
            </div>
          </div>
        </div>

        {/* MESSAGE CONTAINER */}
        {messages.length > 0 && (
          <div
            ref={messageContainerRef}
            className="w-full bg-neutral-950/70 border border-neutral-900 rounded-none p-8 mb-16 h-64 overflow-y-auto transition-all duration-300 scroll-smooth shadow-[0_0_0_1px_#111]"
          >
            <div className="space-y-5">
              {messages.map((msg, index) => (
                <div key={index} className="opacity-0 animate-fadeIn">
                  <div className="font-light text-[11px] text-gray-400 mb-2 uppercase tracking-[0.15em]">
                    {msg.role === 'assistant' ? 'CodeFlex AI' : 'You'}:
                  </div>
                  <p className="text-white font-light leading-relaxed tracking-tight">{msg.content}</p>
                </div>
              ))}

              {callEnded && (
                <div className="opacity-0 animate-fadeIn">
                  <div className="font-light text-[11px] text-white mb-2 uppercase tracking-[0.15em]">System:</div>
                  <p className="text-white font-light leading-relaxed tracking-tight">
                    Your fitness program has been created! Redirecting to your profile...
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* CALL CONTROLS */}
        <div className="w-full flex justify-center gap-5">
          <button
            className={`w-56 py-4 px-10 text-base font-medium tracking-wide relative overflow-hidden transition-colors duration-300 border ${
              callActive
                ? 'bg-white text-black border-white hover:bg-neutral-200'
                : redirecting
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-gradient-to-br from-indigo-500/10 via-violet-500/10 to-fuchsia-500/10 text-indigo-200 border-indigo-400/40 hover:from-indigo-500/20 hover:via-violet-500/20 hover:to-fuchsia-500/20 hover:text-indigo-100'
            } rounded-none shadow-[0_0_0_1px_#222]`}
            onClick={toggleCall}
            disabled={connecting || redirecting}
          >
            {connecting && (
              <span className="absolute inset-0 animate-ping bg-indigo-400/15" />
            )}
            <span className="relative z-10 text-lg font-semibold">
              {callActive
                ? 'End Call'
                : connecting
                  ? 'Connecting...'
                  : redirecting
                    ? 'Redirecting...'
                    : 'Start Call'}
            </span>
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px);} to { opacity: 1; transform: translateY(0);} }
        .animate-fadeIn { animation: fadeIn 0.5s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default GenerateProgramPage;
