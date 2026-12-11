import { useCallback, useEffect, useRef, useState } from "react";

// Voice in: the browser's Web Speech recognition (Chrome, Edge, Safari). Browsers may send the audio
// to their own speech service; K·AI itself never receives or stores it.
const Recognition = () => (typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition)) || null;

export const useListen = ({ onFinal, lang = "en-US" }) => {
    const [listening, setListening] = useState(false);
    const [interim, setInterim] = useState("");
    const rec = useRef(null);
    const finalRef = useRef(onFinal);
    useEffect(() => { finalRef.current = onFinal; }, [onFinal]);
    const supported = Boolean(Recognition());

    const stop = useCallback(() => {
        if (rec.current) rec.current.stop();
    }, []);

    const start = useCallback(() => {
        const R = Recognition();
        if (!R || rec.current) return;
        const r = new R();
        r.lang = lang;
        r.interimResults = true;
        r.maxAlternatives = 1;
        r.onresult = (event) => {
            let text = "";
            let done = false;
            for (let i = event.resultIndex; i < event.results.length; i++) {
                text += event.results[i][0].transcript;
                if (event.results[i].isFinal) done = true;
            }
            setInterim(text);
            if (done) {
                setInterim("");
                finalRef.current(text);
            }
        };
        r.onend = () => { rec.current = null; setListening(false); setInterim(""); };
        r.onerror = () => { rec.current = null; setListening(false); setInterim(""); };
        rec.current = r;
        setListening(true);
        r.start();
    }, [lang]);

    useEffect(() => () => { if (rec.current) rec.current.abort(); }, []);
    return { supported, listening, interim, start, stop };
};

// Voice out: on-device speech synthesis
const synth = () => (typeof window !== "undefined" && window.speechSynthesis) || null;

export const useSpeak = () => {
    const [speaking, setSpeaking] = useState(false);
    const supported = Boolean(synth());

    const cancel = useCallback(() => {
        const s = synth();
        if (s) s.cancel();
        setSpeaking(false);
    }, []);

    const speak = useCallback((text) => {
        const s = synth();
        if (!s || !text || typeof window.SpeechSynthesisUtterance !== "function") return;
        s.cancel();
        const u = new window.SpeechSynthesisUtterance(text.slice(0, 600));
        const voices = s.getVoices ? s.getVoices() : [];
        const voice = voices.find((v) => /en-(GB|US)/.test(v.lang) && /natural|neural|google|samantha|daniel/i.test(v.name)) || voices.find((v) => v.lang && v.lang.startsWith("en"));
        if (voice) u.voice = voice;
        u.rate = 1.02;
        u.pitch = 0.95;
        u.onend = () => setSpeaking(false);
        u.onerror = () => setSpeaking(false);
        setSpeaking(true);
        s.speak(u);
    }, []);

    useEffect(() => cancel, [cancel]);
    return { supported, speaking, speak, cancel };
};
